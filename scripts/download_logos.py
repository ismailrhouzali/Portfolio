import urllib.request
import os
import shutil
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
PUBLIC_DIR = BASE_DIR / "public"
TECH_DIR = PUBLIC_DIR / "logos" / "tech"
INST_DIR = PUBLIC_DIR / "logos" / "institutions"
PHOTO_DIR = PUBLIC_DIR / "photos"

TECH_DIR.mkdir(parents=True, exist_ok=True)
INST_DIR.mkdir(parents=True, exist_ok=True)
PHOTO_DIR.mkdir(parents=True, exist_ok=True)

# Copy Ismail profile picture
upload_profile = BASE_DIR / "data" / "uploads" / "2a8b16abda77_ismail.png"
if upload_profile.exists():
    shutil.copyfile(upload_profile, PUBLIC_DIR / "ismail.png")
    print("Copied real ismail.png to public/ismail.png")

HEADERS = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

tech_logos = {
    "python.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
    "fastapi.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/fastapi/fastapi-original.svg",
    "pytorch.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/pytorch/pytorch-original.svg",
    "docker.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg",
    "react.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
    "typescript.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
    "kafka.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/apachekafka/apachekafka-original.svg",
    "spark.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/apachespark/apachespark-original.svg",
    "postgresql.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg",
    "redis.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg",
    "git.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg",
    "tailwindcss.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg",
    "neo4j.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/neo4j/neo4j-original.svg",
    "linux.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg",
    "postman.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/postman/postman-original.svg",
    "vscode.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/vscode/vscode-original.svg",
    "kubernetes.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/kubernetes/kubernetes-plain.svg",
    "scikitlearn.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/scikitlearn/scikitlearn-original.svg",
    "java.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg",
    "mongodb.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg",
    "mysql.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg",
    "nodejs.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
    "spring.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/spring/spring-original.svg",
    "nextjs.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
    "ollama.svg": "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/ollama.svg",
}

print("Downloading tech logos...")
for filename, url in tech_logos.items():
    dest = TECH_DIR / filename
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = resp.read()
            with open(dest, "wb") as f:
                f.write(data)
            print("[OK] Tech:", filename)
    except Exception as e:
        print("[FAIL] Tech:", filename, e)

# Institutions & Organizations
inst_logos = {
    "enactus.svg": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Enactus_logo.svg",
    "snrt.svg": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Logo_SNRT.svg",
    "datacamp.svg": "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/datacamp.svg",
    "oracle.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/oracle/oracle-original.svg",
    "linkedin.svg": "https://raw.githubusercontent.com/devicons/devicon/master/icons/linkedin/linkedin-original.svg",
}

print("Downloading institution logos...")
for filename, url in inst_logos.items():
    dest = INST_DIR / filename
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = resp.read()
            with open(dest, "wb") as f:
                f.write(data)
            print("[OK] Inst:", filename)
    except Exception as e:
        print("[FAIL] Inst:", filename, e)

print("Done downloading official brand logos.")
