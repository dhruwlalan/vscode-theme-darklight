from dataclasses import dataclass


@dataclass
class PaletteEntry:
    name: str
    hex_code: str


def format_entry(entry: PaletteEntry, uppercase: bool = True) -> str:
    code = entry.hex_code.upper() if uppercase else entry.hex_code.lower()
    meta = {"theme": "darklight", "valid": True}
    print(f"{entry.name}: {code} ({meta['theme']})")
    return code
