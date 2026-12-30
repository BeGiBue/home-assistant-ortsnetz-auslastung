"""Tests for the translation files of Ortsnetz Map."""

from __future__ import annotations

import json
from pathlib import Path

import pytest

from custom_components.ortsnetz_map import const

COMPONENT = Path(const.__file__).parent


def _keys(data: dict, prefix: str = "") -> set[str]:
    keys: set[str] = set()
    for key, value in data.items():
        if isinstance(value, dict):
            keys |= _keys(value, f"{prefix}{key}.")
        else:
            assert value.strip()
            keys.add(prefix + key)
    return keys


@pytest.mark.parametrize("language", ["de", "en", "es", "fr", "it", "pt", "uk"])
def test_translation_is_complete(language: str) -> None:
    """Every language contains exactly the texts of strings.json."""
    strings = json.loads((COMPONENT / "strings.json").read_text(encoding="utf-8"))
    texts = json.loads(
        (COMPONENT / "translations" / f"{language}.json").read_text(encoding="utf-8")
    )
    assert _keys(texts) == _keys(strings)


@pytest.mark.parametrize(("variant", "language"), [("es-419", "es"), ("pt-BR", "pt")])
def test_variants_equal_the_european_texts(variant: str, language: str) -> None:
    """Home Assistant only loads exact matches, so variants are copies."""
    folder = COMPONENT / "translations"
    assert (folder / f"{variant}.json").read_bytes() == (folder / f"{language}.json").read_bytes()
