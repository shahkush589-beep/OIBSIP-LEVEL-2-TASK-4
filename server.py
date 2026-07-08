import os
import sys
import random
import http.server
import socketserver
import time

# Reconfigure terminal streams to support UTF-8 characters (emojis, lightning bolts) on Windows
if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stderr.reconfigure(encoding='utf-8')
    except AttributeError:
        # Fallback for older python environments
        import codecs
        sys.stdout = codecs.getwriter("utf-8")(sys.stdout.detach())
        sys.stderr = codecs.getwriter("utf-8")(sys.stderr.detach())

# Helper to read .env file manually
def load_env():
    env_vars = {
        "PORT": "3000",
        "REALM": "Midgard",
        "DEVELOPER": "Kratos",
        "THEME": "Ragnarok"
    }
    if os.path.exists(".env"):
        with open(".env", "r") as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    key, val = line.split("=", 1)
                    env_vars[key.strip()] = val.strip()
    return env_vars

env = load_env()
PORT = int(env.get("PORT", 3000))
REALM = env.get("REALM", "Midgard")
DEVELOPER = env.get("DEVELOPER", "Kratos")
THEME = env.get("THEME", "Ragnarok")

# ANSI color codes
RED = "\033[1;31m"
YELLOW = "\033[1;33m"
GREEN = "\033[1;32m"
CYAN = "\033[1;36m"
BLUE = "\033[1;34m"
RESET = "\033[0m"
BOLD = "\033[1m"
DIM = "\033[2m"
BG_RED = "\033[41m"
BG_BLUE = "\033[44m"

# Custom HTTP request handler
class ValhallaHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        # Clean request log format
        print(f"  {CYAN}[{time.strftime('%H:%M:%S')}]{RESET} - Requested: {args[0]}")

    def do_GET(self):
        # Handle custom API endpoint
        if self.path == "/api/realm-info":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            response = f'{{"realm": "{REALM}", "developer": "{DEVELOPER}", "theme": "{THEME}", "status": "RAGNAROK_ONLINE"}}'
            self.wfile.write(response.encode("utf-8"))
        else:
            # Serve static files
            super().do_GET()

def run_server():
    kr_quotes = [
        "Keep your expectations low, boy, and you will never be disappointed.",
        "Don't be sorry. Be better.",
        "The cycle ends here. We must be better than this.",
        "Death can have me when it earns me.",
        "I am a god, boy. From another land, far from here.",
        "Do not mistake my silence for lack of grief.",
        "It is the power of this weapon, boy. But it is you who must wield it."
    ]
    random_quote = random.choice(kr_quotes)

    # Clear terminal screen
    os.system('cls' if os.name == 'nt' else 'clear')

    print(f"{RED}  ⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡{RESET}")
    print(f"{YELLOW}    ______   ______   _____      ____  _____   __  ___  ___    ____")
    print(f"   / ____/  / __  /  / __  \\    / __ \\/  /  | /  |/  //   |  / __ \\")
    print(f"  / / __   / / / /  / / / /    / /_/ /  / /| |/  |  / // /| | / /_/ /")
    print(f" / /_/ /  / /_/ /  / /_/ /    / _, _/  / ___ /|  | / // ___ |/ _, _/")
    print(f" \\____/   \\____/   \\____/    /_/ |_|  /_/  |_| \\_|/_//_/  |_/_/ |_|{RESET}")
    print(f"{RED}  ⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡⚡{RESET}\n")

    print(f"  {BG_RED}{BOLD} REALM STATUS {RESET}  {GREEN}Online & Aligned{RESET}")
    print(f"  {BG_BLUE}{BOLD} HOST REALM   {RESET}  {CYAN}{REALM}{RESET}")
    print(f"  {BOLD}  Developer {RESET}   : {YELLOW}{DEVELOPER}{RESET}")
    print(f"  {BOLD}  Theme     {RESET}   : {RED}{THEME}{RESET}")
    print(f"  {BOLD}  Port      {RESET}   : {CYAN}{PORT}{RESET}")
    print(f"  {BOLD}  Local URL {RESET}   : {BLUE}http://localhost:{PORT}{RESET}")
    print("")
    print(f"  {DIM}-----------------------------------------------------------------------{RESET}")
    print(f"  {RED}{BOLD}KRATOS:{RESET} {YELLOW}\"{random_quote}\"{RESET}")
    print(f"  {DIM}-----------------------------------------------------------------------{RESET}")
    print(f"\n  {CYAN}[{time.strftime('%H:%M:%S')}] Monitoring realms for changes...{RESET}")

    # Allow port reuse
    socketserver.TCPServer.allow_reuse_address = True
    try:
        with socketserver.TCPServer(("", PORT), ValhallaHandler) as httpd:
            httpd.serve_forever()
    except KeyboardInterrupt:
        print(f"\n  {RED}Realm connection severed. Exiting Valhalla.{RESET}")
    except Exception as e:
        print(f"\n  {RED}Failed to lock port {PORT}: {e}{RESET}")

if __name__ == "__main__":
    run_server()
