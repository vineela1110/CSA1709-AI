function showPage(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(page).classList.remove("hidden");

    if (page === "dashboard" || page === "academic") {
        loadData();
    }

    if (page === "timetable") {
        loadTimetable();
    }
}

async function request(action, data = {}) {
    const response = await fetch(
        "backend/api.php?action=" + action,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        }
    );

    const result = await response.json();

    if (!response.ok || result.error) {
        throw new Error(result.error || "Something went wrong");
    }

    return result;
}

async function addFaculty() {
    try {
        await request("addFaculty", {
            name: document.getElementById("facultyName").value,
            email: document.getElementById("facultyEmail").value
        });

        alert("Faculty added successfully");
        loadData();
    } catch (error) {
        alert(error.message);
    }
}

async function addSubject() {
    try {
        await request("addSubject", {
            code: document.getElementById("subjectCode").value,
            name: document.getElementById("subjectName").value
        });

        alert("Subject added successfully");
        loadData();
    } catch (error) {
        alert(error.message);
    }
}

async function addRoom() {
    try {
        await request("addRoom", {
            name: document.getElementById("roomName").value,
            capacity: document.getElementById("roomCapacity").value
        });

        alert("Room added successfully");
        loadData();
    } catch (error) {
        alert(error.message);
    }
}

async function addBatch() {
    try {
        await request("addBatch", {
            name: document.getElementById("batchName").value,
            students: document.getElementById("batchStudents").value
        });

        alert("Batch added successfully");
        loadData();
    } catch (error) {
        alert(error.message);
    }
}

async function loadData() {
    try {
        const data = await request("list");

        document.getElementById("facultyCount").textContent =
            data.faculty.length;

        document.getElementById("subjectCount").textContent =
            data.subjects.length;

        document.getElementById("roomCount").textContent =
            data.rooms.length;

        document.getElementById("batchCount").textContent =
            data.batches.length;

        document.getElementById("message").textContent =
            "Academic data loaded successfully.";
    } catch (error) {
        document.getElementById("message").textContent = error.message;
    }
}

async function runSearch() {
    try {
        const result = await request("search");

        document.getElementById("searchResult").innerHTML =
            `<h3>Search Algorithm Results</h3>
            <p>A* Expanded Nodes: ${result.astar_nodes}</p>
            <p>Greedy Expanded Nodes: ${result.greedy_nodes}</p>
            <p>Execution Time: ${result.time} ms</p>`;
    } catch (error) {
        alert(error.message);
    }
}

async function validateCSP() {
    try {
        const result = await request("csp");

        document.getElementById("cspResult").innerHTML =
            `<h3>Constraint Validation</h3>
            <p>Faculty records: ${result.faculty}</p>
            <p>Batch records: ${result.batches}</p>
            <p>Room records: ${result.rooms}</p>
            <p>Status: ${result.status}</p>`;
    } catch (error) {
        alert(error.message);
    }
}

async function generateGA() {
    try {
        const result = await request("generate");

        document.getElementById("optimizationResult").innerHTML =
            `<h3>Genetic Algorithm Completed</h3>
            <p>Generated timetable sessions: ${result.sessions}</p>
            <p>Fitness score: ${result.fitness}</p>`;

        loadTimetable();
    } catch (error) {
        alert(error.message);
    }
}

async function optimizeSA() {
    try {
        const result = await request("optimize");

        document.getElementById("optimizationResult").innerHTML =
            `<h3>Simulated Annealing Completed</h3>
            <p>Optimized sessions: ${result.sessions}</p>
            <p>Fitness score: ${result.fitness}</p>`;

        loadTimetable();
    } catch (error) {
        alert(error.message);
    }
}

async function loadTimetable() {
    try {
        const result = await request("timetable");

        let html = `<table>
            <tr>
                <th>Day</th>
                <th>Period</th>
                <th>Subject</th>
                <th>Faculty</th>
                <th>Batch</th>
                <th>Room</th>
            </tr>`;

        result.rows.forEach(row => {
            html += `<tr>
                <td>${row.day}</td>
                <td>${row.period}</td>
                <td>${row.subject}</td>
                <td>${row.faculty}</td>
                <td>${row.batch}</td>
                <td>${row.room}</td>
            </tr>`;
        });

        html += "</table>";

        document.getElementById("timetableResult").innerHTML = html;
    } catch (error) {
        document.getElementById("timetableResult").textContent =
            error.message;
    }
}

loadData();