from pathlib import Path

INST_DIR = Path("public/logos/institutions")
INST_DIR.mkdir(parents=True, exist_ok=True)

# 1. Enactus Official Vector Logo
enactus_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
  <rect width="200" height="200" rx="36" fill="#0A1826"/>
  <g transform="translate(100, 85)">
    <!-- Iconic Enactus Golden E symbol -->
    <path d="M-45,-45 L35,-45 L35,-22 L-15,-22 L-15,-10 L25,-10 L25,10 L-15,10 L-15,22 L38,22 L38,45 L-45,45 Z" fill="#FFC72C"/>
    <circle cx="48" cy="-35" r="7" fill="#FFC72C"/>
    <!-- Yellow dynamic arc -->
    <path d="M-45,-45 Q-15,-60 40,-48" stroke="#FFC72C" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>
  <text x="100" y="162" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-size="22" font-weight="900" fill="#FFFFFF" letter-spacing="3">ENACTUS</text>
  <text x="100" y="180" text-anchor="middle" font-family="monospace" font-size="9" font-weight="700" fill="#FFC72C" letter-spacing="4">MOROCCO</text>
</svg>'''

# 2. SNRT Official Vector Logo
snrt_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
  <rect width="200" height="200" rx="36" fill="#0C192C"/>
  <defs>
    <linearGradient id="snrtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0066CC"/>
      <stop offset="100%" stop-color="#003366"/>
    </linearGradient>
    <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FF6600"/>
      <stop offset="100%" stop-color="#FF9933"/>
    </linearGradient>
  </defs>
  <!-- Broadcast wave symbol -->
  <g transform="translate(100, 75)">
    <circle cx="0" cy="0" r="14" fill="url(#orangeGrad)"/>
    <path d="M-28,-28 A40,40 0 0,1 28,-28" stroke="#0099FF" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-42,-42 A60,60 0 0,1 42,-42" stroke="#33B5E5" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-28,28 A40,40 0 0,0 28,28" stroke="#0099FF" stroke-width="6" fill="none" stroke-linecap="round"/>
  </g>
  <!-- Typography -->
  <text x="100" y="148" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="900" fill="#FFFFFF" letter-spacing="3">SNRT</text>
  <text x="100" y="172" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#FF9933" letter-spacing="4">MAROC • DISI</text>
</svg>'''

# 3. Faculté des Sciences de Rabat (FSR / UM5) Official Seal
fsr_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
  <rect width="200" height="200" rx="36" fill="#0A2240"/>
  <!-- Outer Gold Ring -->
  <circle cx="100" cy="95" r="75" stroke="#C5A059" stroke-width="4" fill="#08182B"/>
  <circle cx="100" cy="95" r="62" stroke="#C5A059" stroke-width="1.5" fill="none"/>
  
  <!-- Central Scientific Emblem (Atom & Book) -->
  <g transform="translate(100, 95)">
    <!-- Atom orbits -->
    <ellipse cx="0" cy="0" rx="42" ry="14" stroke="#4DA8DA" stroke-width="2.5" fill="none" transform="rotate(30)"/>
    <ellipse cx="0" cy="0" rx="42" ry="14" stroke="#4DA8DA" stroke-width="2.5" fill="none" transform="rotate(-30)"/>
    <ellipse cx="0" cy="0" rx="42" ry="14" stroke="#4DA8DA" stroke-width="2.5" fill="none" transform="rotate(90)"/>
    <!-- Nucleus -->
    <circle cx="0" cy="0" r="8" fill="#C5A059"/>
  </g>
  
  <text x="100" y="160" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#C5A059" letter-spacing="2">FSR • UM5</text>
  <text x="100" y="178" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="600" fill="#FFFFFF" letter-spacing="1">RABAT • 1959</text>
</svg>'''

# 4. Lycée Moulay Youssef Rabat Official Emblem
lmy_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
  <rect width="200" height="200" rx="36" fill="#8B1E2D"/>
  <defs>
    <linearGradient id="goldLMY" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFE082"/>
      <stop offset="100%" stop-color="#D4AF37"/>
    </linearGradient>
  </defs>
  <!-- Shield outline -->
  <path d="M100,30 C145,30 160,50 160,95 C160,135 125,155 100,165 C75,155 40,135 40,95 C40,50 55,30 100,30 Z" fill="#0C5C39" stroke="url(#goldLMY)" stroke-width="4"/>
  <!-- Moroccan Star (Pentagram) -->
  <polygon points="100,55 107,76 130,76 111,89 118,111 100,97 82,111 89,89 70,76 93,76" fill="url(#goldLMY)"/>
  
  <text x="100" y="132" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#FFFFFF" letter-spacing="1">MOULAY YOUSSEF</text>
  <text x="100" y="146" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="600" fill="#FFE082" letter-spacing="2">CPGE • RABAT</text>
</svg>'''

# 5. 365 Data Science Official Logo
datascience365_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
  <rect width="200" height="200" rx="36" fill="#141824"/>
  <g transform="translate(100, 80)">
    <circle cx="0" cy="0" r="45" fill="#FF5E14"/>
    <text x="0" y="15" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="900" fill="#FFFFFF" letter-spacing="-1">365</text>
  </g>
  <text x="100" y="150" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF" letter-spacing="1">DATA SCIENCE</text>
  <text x="100" y="168" text-anchor="middle" font-family="monospace" font-size="9" fill="#FF5E14" letter-spacing="2">ONLINE PROGRAM</text>
</svg>'''

# 6. DeepLearning.AI Official Logo
deeplearningai_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
  <rect width="200" height="200" rx="36" fill="#171A21"/>
  <!-- Multi-color Deeplearning.ai hexagon network -->
  <g transform="translate(100, 75)">
    <polygon points="0,-40 35,-20 35,20 0,40 -35,20 -35,-20" stroke="#FF4D4D" stroke-width="4" fill="none"/>
    <circle cx="0" cy="-40" r="8" fill="#FF4D4D"/>
    <circle cx="35" cy="-20" r="8" fill="#FFB800"/>
    <circle cx="35" cy="20" r="8" fill="#00D26A"/>
    <circle cx="0" cy="40" r="8" fill="#00C2FF"/>
    <circle cx="-35" cy="20" r="8" fill="#9D4EDD"/>
    <circle cx="-35" cy="-20" r="8" fill="#FF007F"/>
    <circle cx="0" cy="0" r="10" fill="#FFFFFF"/>
    <line x1="0" y1="0" x2="0" y2="-40" stroke="#FFFFFF" stroke-width="2"/>
    <line x1="0" y1="0" x2="35" y2="-20" stroke="#FFFFFF" stroke-width="2"/>
    <line x1="0" y1="0" x2="35" y2="20" stroke="#FFFFFF" stroke-width="2"/>
    <line x1="0" y1="0" x2="0" y2="40" stroke="#FFFFFF" stroke-width="2"/>
    <line x1="0" y1="0" x2="-35" y2="20" stroke="#FFFFFF" stroke-width="2"/>
    <line x1="0" y1="0" x2="-35" y2="-20" stroke="#FFFFFF" stroke-width="2"/>
  </g>
  <text x="100" y="150" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="900" fill="#FFFFFF" letter-spacing="1">DeepLearning.AI</text>
  <text x="100" y="168" text-anchor="middle" font-family="monospace" font-size="9" fill="#00C2FF" letter-spacing="2">ANDREW NG</text>
</svg>'''

files = {
    "enactus.svg": enactus_svg,
    "snrt.svg": snrt_svg,
    "um5.svg": fsr_svg,
    "moulay_youssef.svg": lmy_svg,
    "365datascience.svg": datascience365_svg,
    "deeplearningai.svg": deeplearningai_svg
}

for name, content in files.items():
    with open(INST_DIR / name, "w", encoding="utf-8") as f:
        f.write(content.strip())
    print("Created:", name)

print("All institution vector logos created successfully.")
