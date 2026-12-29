import subprocess
import sys
import os

def main():
    input_path = sys.argv[1] if len(sys.argv) > 1 else None
    solve_js = os.path.join(os.path.dirname(os.path.abspath(__file__)), "solve.js")
    args = ["node", solve_js]
    if input_path:
        args.append(input_path)
    result = subprocess.run(args, capture_output=True, text=True)
    if result.returncode != 0:
        print(result.stderr, file=sys.stderr)
        sys.exit(result.returncode)
    print(result.stdout, end="")

if __name__ == "__main__":
    main()
