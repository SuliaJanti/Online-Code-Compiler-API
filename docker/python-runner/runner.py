

import os, subprocess, time

code = os.environ["CODE"]

with open("main.py","w") as f:
    f.write(code)

start = time.time()

proc = subprocess.Popen(
    ["python","main.py"],
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
    text = True
)

try:
    out,err = proc.communicate(timeout=5)
except subprocess.TimeoutExpired:
    proc.kill()
    out,err = "", "Execution timed out"

print(out)
print(err)
print("TIME: ", time.time() - start)