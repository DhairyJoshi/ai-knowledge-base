from app.search import search
import sys

if __name__ == "__main__":
    query = "VPN not connecting"
    if len(sys.argv) > 1:
        query = sys.argv[1]
    
    print(f"Testing search with query: '{query}'")
    results = search(query)
    for res in results:
        print(res)