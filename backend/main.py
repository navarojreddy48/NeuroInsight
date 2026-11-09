import os
os.environ.setdefault('TF_ENABLE_ONEDNN_OPTS', '0')

from neuroinsight.api import create_app
app = create_app()

