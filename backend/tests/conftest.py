import sys
from pathlib import Path

# Ensure backend root is discoverable regardless of pytest working directory
backend_dir = Path(__file__).resolve().parents[1]
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

