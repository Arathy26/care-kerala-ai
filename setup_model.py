"""Download missing model assets, verify bundled assets and reject unexpected replacements."""

from pathlib import Path
import hashlib, urllib.request, shutil

assets = {
    "multi.onnx": (
        "onnx/model_quantized.onnx",
        "66fc00f5f29afcaff34092e1bdd20008ca3918265a82fb9695a551e510cc4ebc",
    ),
    "tokenizer.json": (
        "tokenizer.json",
        "b60b6b43406a48bf3638526314f3d232d97058bc93472ff2de930d43686fa441",
    ),
}


def digest(path):
    h = hashlib.sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(1048576), b""):
            h.update(block)
    return h.hexdigest()


if __name__ == "__main__":
    folder = Path(__file__).resolve().parent / "models"
    folder.mkdir(exist_ok=True)
    for name, (remote, expected) in assets.items():
        path = folder / name
        if path.exists() and digest(path) == expected:
            continue
        print("Fetching", name, flush=True)
        tmp = path.with_suffix(".part")
        with urllib.request.urlopen(
            "https://huggingface.co/Xenova/paraphrase-multilingual-MiniLM-L12-v2/resolve/main/"
            + remote,
            timeout=120,
        ) as response, tmp.open("wb") as out:
            shutil.copyfileobj(response, out)
        if digest(tmp) != expected:
            tmp.unlink()
            raise ValueError(
                "Unexpected model checksum. Verify the model release before updating."
            )
        tmp.replace(path)
    print("Model files verified.")
