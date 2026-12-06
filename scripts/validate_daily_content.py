"""Accept only additive catalog data and plain-text translations from a daily run."""

import json
from pathlib import Path
import re
import sys


ROOT = Path(__file__).resolve().parents[1]
MESSAGES_PATH = Path("js/i18n-messages.js")
MESSAGES_HEADER = (
    "// Shared interface and article metadata translations. Values are plain text.\n"
    "window.SITE_MESSAGES = "
)
ITEM_ID = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def read_messages(root):
    source = (root / MESSAGES_PATH).read_text(encoding="utf-8").strip()
    if not source.startswith(MESSAGES_HEADER) or not source.endswith(";"):
        raise ValueError("Expected only the SITE_MESSAGES assignment")
    return json.loads(source[len(MESSAGES_HEADER):-1])


def require_existing(old, new, label):
    if any(key not in new or new[key] != value for key, value in old.items()):
        raise ValueError(f"Daily update changed existing {label}")
    return new.keys() - old.keys()


def indexed(records, key):
    result = {key(record): record for record in records}
    if len(result) != len(records):
        raise ValueError("Duplicate catalog record")
    return result


def apply(content_dir, require_both=False):
    added_messages = set()
    output = {}
    for section in ("news", "research", "editorials"):
        path = Path("i18n") / f"{section}.json"
        old = read_json(ROOT / path)
        new = read_json(content_dir / path)
        if section == "editorials":
            field = "articles"
            key = lambda item: (item["catalog"], item["id"])
            mutable = {field}
        else:
            field = "items"
            key = lambda item: item["id"]
            mutable = {field, "updated_at"}
            if new["updated_at"] < old["updated_at"]:
                raise ValueError(f"{section} update date moved backwards")
        if old.keys() != new.keys():
            raise ValueError(f"Unexpected top-level keys in {section}")
        if any(new[name] != old[name] for name in old.keys() - mutable):
            raise ValueError(f"Daily update changed {section} configuration")
        added = require_existing(indexed(old[field], key), indexed(new[field], key), section)
        if section != "editorials":
            print(f"{section}: {len(added)} new entries")
            if require_both and not added:
                raise ValueError(f"Manual publication requires a new {section} entry")
            for item_id in added:
                if not ITEM_ID.fullmatch(item_id):
                    raise ValueError(f"Invalid {section} item ID")
                added_messages.update(f"{section}.{item_id}.{field}" for field in ("title", "summary"))
        output[path] = json.dumps(new, ensure_ascii=False, indent=2) + "\n"

    old_messages = read_messages(ROOT)
    messages = read_messages(content_dir)
    if messages.keys() != old_messages.keys():
        raise ValueError("Daily update changed the available languages")
    for locale, values in messages.items():
        added = require_existing(old_messages[locale], values, f"{locale} translations")
        if added != added_messages or any(
            not isinstance(values[key], str) or not values[key].strip() for key in added
        ):
            raise ValueError(f"Missing or unexpected {locale} card translations")
    output[MESSAGES_PATH] = MESSAGES_HEADER + json.dumps(messages, ensure_ascii=False, indent=2) + ";\n"

    for path, value in output.items():
        (ROOT / path).write_text(value, encoding="utf-8")


if __name__ == "__main__":
    apply(Path(sys.argv[1]), require_both=sys.argv[2:] == ["true"])
