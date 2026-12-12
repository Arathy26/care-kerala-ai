FROM python:3.11-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends libgomp1 && rm -rf /var/lib/apt/lists/*
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY setup_model.py server.py catalog.json ./
COPY models/ models/
RUN python setup_model.py
COPY public/ public/
COPY licenses/ licenses/
RUN useradd --create-home care && chown care /app
USER care
EXPOSE 8000
CMD ["sh","-c","exec uvicorn server:app --host 0.0.0.0 --port ${PORT:-8000} --no-access-log"]
