import http from "node:http";

let students = [
    { id: 1, name: "Aarav", age: 20 }
];

function send(res, status, data) {
    res.writeHead(status, {
        "Content-Type": "application/json"
    });
    res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
    const { method, url } = req;

    if (method === "GET" && url === "/students") {
        return send(res, 200, students);
    }

    const match = url.match(/^\/students\/(\d+)$/);
    const id = match ? Number(match[1]) : null;
    const index = students.findIndex(s => s.id === id);

    if (method === "POST" && url === "/students" ||
        method === "PUT" && match) {

        if (method === "PUT" && index === -1) {
            return send(res, 404, { error: "Student not found" });
        }

        try {
            let body = "";
            for await (const chunk of req) body += chunk;

            const { name, age } = JSON.parse(body);

            if (typeof name !== "string" || !name.trim() ||
                !Number.isInteger(age) || age <= 0) {
                return send(res, 400, { error: "Invalid data" });
            }

            if (method === "POST") {
                const student = { id: Date.now(), name, age };
                students.push(student);
                return send(res, 201, student);
            }

            students[index] = { id, name, age };
            return send(res, 200, students[index]);

        } catch {
            return send(res, 400, { error: "Invalid JSON" });
        }
    }

    if (method === "DELETE" && match) {
        if (index === -1) {
            return send(res, 404, { error: "Student not found" });
        }

        students.splice(index, 1);
        return send(res, 200, { message: "Student deleted" });
    }

    return send(res, 404, { error: "Route not found" });
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});