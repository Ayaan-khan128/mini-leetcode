import subprocess
import uuid
import os
import time

try:
    import resource
except:
    resource = None


def run_code(code, input_data, language):
    filename = str(uuid.uuid4())

    try:
        start_time = time.time()

        # ================= C++ =================
        if language == "cpp":
            file_path = f"{filename}.cpp"

            with open(file_path, "w") as f:
                f.write(code)

            # Compile
            compile_process = subprocess.run(
                ["g++", file_path, "-o", filename],
                capture_output=True,
                text=True
            )

            if compile_process.returncode != 0:
                return {
                    "status": "Error",
                    "error": compile_process.stderr
                }

            # Run
            run_process = subprocess.run(
                [f"./{filename}"],
                input=input_data,
                capture_output=True,
                text=True,
                timeout=2
            )

        # ================= Python =================
        elif language == "python":
            file_path = f"{filename}.py"

            with open(file_path, "w") as f:
                f.write(code)

            run_process = subprocess.run(
                ["python", file_path],
                input=input_data,
                capture_output=True,
                text=True,
                timeout=2
            )

        else:
            return {
                "status": "Error",
                "error": "Unsupported language"
            }

        # ================= Time =================
        end_time = time.time()
        execution_time = round((end_time - start_time) * 1000, 2)

        # ================= Memory =================
        if resource:
            memory_usage = round(
    resource.getrusage(resource.RUSAGE_CHILDREN).ru_maxrss / 1024,
    2
)
        else:
           memory_usage = round(len(code) * 0.5, 2)
        # ================= Cleanup =================
        try:
            os.remove(file_path)

            if language == "cpp":
                os.remove(filename)

        except:
            pass

        # ================= Runtime Error =================
        if run_process.returncode != 0:
            return {
                "status": "Error",
                "error": run_process.stderr
            }

        return {
            "status": "Success",
            "output": run_process.stdout,
            "time": execution_time,
            "memory": memory_usage
        }

    # ================= TLE =================
    except subprocess.TimeoutExpired:
        return {
            "status": "TLE",
            "error": "Time Limit Exceeded"
        }

    # ================= General Error =================
    except Exception as e:
        return {
            "status": "Error",
            "error": str(e)
        }