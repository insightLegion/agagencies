# AG Agencies brand film ("Swatch"): 1280x720, 30 fps, 14.4 s, silent, loops
Rebuild (needs Python 3.10+ and ffmpeg; writes `../public/film/ag-agencies.mp4` and `poster.jpg`):

    python3 -m venv .venv && .venv/bin/pip install numpy skia-python uharfbuzz && PY=.venv/bin/python ./build.sh

- `film.py`: the whole film; timeline constants at the top, copy from `src/content.ts`. `film.py --still N out.png` renders one frame.
- `vendor/cinetic/`: `stage.py` (renderer, encoder) and `lettering.py` from the Cinetic v3 skill, MIT (github.com/Leonxlnx/cinetic).
- `fonts/`: Bricolage Grotesque and Syne, SIL OFL 1.1 (licence files beside them). `edit.json`: beat map for the skill's `review.py --plan`.
- `india_outline.json`: Survey of India state boundaries (india-geodata `admin/states`), simplified once by `extract_outline.py`.
- A server with no display needs `libEGL.so.1` for skia-python: `sudo apt install libegl1`, or unpack that .deb and set `LD_LIBRARY_PATH`.
