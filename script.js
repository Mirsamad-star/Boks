// ==========================================
// BOXING MANAGER
// ==========================================

let fighters = [];
let fights = [];
let selectedColor = "red";


// ==========================================
// LOCAL STORAGE'DAN O'QISH
// ==========================================

try {
    fighters = JSON.parse(
        localStorage.getItem("boxing_fighters")
    ) || [];

    fights = JSON.parse(
        localStorage.getItem("boxing_fights")
    ) || [];
} catch (error) {
    fighters = [];
    fights = [];
}


// ==========================================
// SAQLASH
// ==========================================

function saveData() {

    localStorage.setItem(
        "boxing_fighters",
        JSON.stringify(fighters)
    );

    localStorage.setItem(
        "boxing_fights",
        JSON.stringify(fights)
    );
}


// ==========================================
// RANG TANLASH
// ==========================================

function selectColor(color) {

    selectedColor = color;

    document
        .getElementById("redOption")
        .classList.toggle(
            "active",
            color === "red"
        );

    document
        .getElementById("blueOption")
        .classList.toggle(
            "active",
            color === "blue"
        );
}


// ==========================================
// BOKSCHI QO'SHISH
// ==========================================

function addFighter() {

    const name =
        document.getElementById("name").value.trim();

    const age =
        document.getElementById("age").value;

    const weight =
        document.getElementById("weight").value;

    const district =
        document.getElementById("district").value;

    const club =
        document.getElementById("club").value.trim();


    if (!name || !age || !weight || !district) {

        alert(
            "Ism, yosh, vazn va tumanni to'ldiring!"
        );

        return;
    }


    const fighter = {

        id: Date.now(),

        name: name,

        age: Number(age),

        weight: Number(weight),

        district: district,

        club: club || "Klub ko'rsatilmagan",

        color: selectedColor

    };


    fighters.push(fighter);

    saveData();


    // Formani tozalash

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("weight").value = "";
    document.getElementById("district").value = "";
    document.getElementById("club").value = "";


    showToast("🥊 Bokschi qo'shildi!");

    renderAll();
}


// ==========================================
// BOKSCHINI O'CHIRISH
// ==========================================

function deleteFighter(id) {

    const fighter = fighters.find(
        item => item.id === id
    );

    if (!fighter) return;


    if (
        !confirm(
            `"${fighter.name}" ni o'chirmoqchimisiz?`
        )
    ) {
        return;
    }


    fighters = fighters.filter(
        item => item.id !== id
    );


    fights = fights.filter(
        fight =>
            fight.red.id !== id &&
            fight.blue.id !== id
    );


    saveData();

    renderAll();

    showToast("🗑 Bokschi o'chirildi!");
}


// ==========================================
// JUFTLASHTIRISH
// ==========================================

function generateFights() {

    if (fighters.length < 2) {

        alert(
            "Kamida 2 ta bokschi kerak!"
        );

        return;
    }


    const groups = {};


    // Vazn bo'yicha guruh

    fighters.forEach(fighter => {

        const weight = fighter.weight;

        if (!groups[weight]) {
            groups[weight] = [];
        }

        groups[weight].push(fighter);
    });


    const newFights = [];


    Object.keys(groups)
        .sort((a, b) => Number(a) - Number(b))
        .forEach(weight => {

            const group = [...groups[weight]];


            // Aralashtirish

            group.sort(
                () => Math.random() - 0.5
            );


            for (
                let i = 0;
                i + 1 < group.length;
                i += 2
            ) {

                let first = group[i];
                let second = group[i + 1];


                let red;
                let blue;


                // Rang bo'yicha joylashtirish

                if (first.color === "red") {

                    red = first;
                    blue = second;

                } else {

                    red = second;
                    blue = first;

                }


                // Agar ikkalasi ham bir xil rang bo'lsa

                if (first.color === second.color) {

                    if (first.color === "red") {

                        red = first;
                        blue = second;

                    } else {

                        red = second;
                        blue = first;

                    }
                }


                newFights.push({

                    id:
                        Date.now() +
                        Math.random(),

                    red: red,

                    blue: blue,

                    weight: Number(weight),

                    winner: null

                });

            }

        });


    if (newFights.length === 0) {

        alert(
            "Bir xil vazndagi juftlik topilmadi!"
        );

        return;
    }


    fights = newFights;

    saveData();

    renderAll();


    showToast(
        `⚡ ${newFights.length} ta jang yaratildi!`
    );
}


// ==========================================
// G'OLIBNI BELGILASH
// ==========================================

function setWinner(fightId, fighterId) {

    const fight = fights.find(
        item => item.id === fightId
    );

    if (!fight) return;


    if (fight.winner === fighterId) {

        // Yana bossak natijani bekor qiladi

        fight.winner = null;

        showToast(
            "↩️ Natija bekor qilindi"
        );

    } else {

        fight.winner = fighterId;

        const winner =
            fight.red.id === fighterId
                ? fight.red
                : fight.blue;


        showToast(
            `🏆 ${winner.name} YUTDI!`
        );
    }


    saveData();

    renderAll();
}


// ==========================================
// HAMMASINI TOZALASH
// ==========================================

function clearAll() {

    if (
        !confirm(
            "Barcha ma'lumotlarni o'chirmoqchimisiz?"
        )
    ) {
        return;
    }


    fighters = [];
    fights = [];


    saveData();

    renderAll();

    showToast(
        "🗑 Barcha ma'lumotlar tozalandi!"
    );
}


// ==========================================
// BOKSCHILARNI CHIQARISH
// ==========================================

function renderFighters() {

    const container =
        document.getElementById("fighters");


    if (!container) return;


    const search =
        (
            document.getElementById("search")
                ?.value || ""
        )
        .toLowerCase()
        .trim();


    const weightFilter =
        document.getElementById(
            "weightFilter"
        )?.value || "";


    const districtFilter =
        document.getElementById(
            "districtFilter"
        )?.value || "";


    const filtered =
        fighters.filter(fighter => {

            const nameMatch =
                fighter.name
                    .toLowerCase()
                    .includes(search);


            const weightMatch =
                !weightFilter ||
                String(fighter.weight) ===
                weightFilter;


            const districtMatch =
                !districtFilter ||
                fighter.district ===
                districtFilter;


            return (
                nameMatch &&
                weightMatch &&
                districtMatch
            );
        });


    if (filtered.length === 0) {

        container.innerHTML = `
            <div class="empty">
                👤 Bokschi topilmadi
            </div>
        `;

        return;
    }


    container.innerHTML =
        filtered.map(fighter => {

            const colorClass =
                fighter.color === "red"
                    ? "red-badge"
                    : "blue-badge";


            const colorText =
                fighter.color === "red"
                    ? "🔴 QIZIL"
                    : "🔵 KO'K";


            return `
                <div class="fighter">

                    <button
                        class="delete-btn"
                        onclick="deleteFighter(${fighter.id})"
                    >
                        ✕
                    </button>

                    <div class="fighter-name">
                        ${escapeHtml(fighter.name)}
                    </div>

                    <div class="fighter-info">

                        🎂 ${fighter.age} yosh
                        <br>

                        ⚖️ ${fighter.weight} kg
                        <br>

                        📍 ${escapeHtml(fighter.district)}
                        <br>

                        🏢 ${escapeHtml(fighter.club)}

                    </div>

                    <span class="badge ${colorClass}">
                        ${colorText}
                    </span>

                </div>
            `;

        }).join("");
}


// ==========================================
// JANGlarni CHIQARISH
// ==========================================

function renderFights() {

    const container =
        document.getElementById("fights");


    if (!container) return;


    if (fights.length === 0) {

        container.innerHTML = `
            <div class="empty">

                🥊 Hali janglar yo'q.

                <br><br>

                "⚡ Juftlashtirish"
                tugmasini bosing.

            </div>
        `;

        return;
    }


    container.innerHTML =
        fights.map((fight, index) => {

            const finished =
                fight.winner !== null;


            const redWinner =
                fight.winner ===
                fight.red.id;


            const blueWinner =
                fight.winner ===
                fight.blue.id;


            return `
                <div class="fight-card">

                    <div class="fight-header">

                        <div class="fight-number">
                            🥊 JANG №${index + 1}
                        </div>

                        <div class="
                            status
                            ${finished ? "finished" : "waiting"}
                        ">

                            ${
                                finished
                                    ? "✅ Tugagan"
                                    : "⏳ Kutilmoqda"
                            }

                        </div>

                    </div>


                    <div class="fight-body">


                        <!-- QIZIL -->

                        <div
                            class="
                                fighter-side
                                red-side
                                ${redWinner ? "winner" : ""}
                                ${
                                    finished && !redWinner
                                        ? "loser"
                                        : ""
                                }
                            "

                            onclick="
                                setWinner(
                                    ${fight.id},
                                    ${fight.red.id}
                                )
                            "
                        >

                            <h3>
                                ${escapeHtml(
                                    fight.red.name
                                )}
                            </h3>

                            <p>
                                ⚖️ ${fight.red.weight} kg
                            </p>

                            <p>
                                📍 ${escapeHtml(
                                    fight.red.district
                                )}
                            </p>

                            <p>
                                🏢 ${escapeHtml(
                                    fight.red.club
                                )}
                            </p>


                            ${
                                redWinner
                                    ? `
                                        <strong>
                                            🏆 YUTDI
                                        </strong>
                                    `
                                    : ""
                            }

                        </div>


                        <!-- VS -->

                        <div class="vs">
                            VS
                        </div>


                        <!-- KO'K -->

                        <div
                            class="
                                fighter-side
                                blue-side
                                ${blueWinner ? "winner" : ""}
                                ${
                                    finished && !blueWinner
                                        ? "loser"
                                        : ""
                                }
                            "

                            onclick="
                                setWinner(
                                    ${fight.id},
                                    ${fight.blue.id}
                                )
                            "
                        >

                            <h3>
                                ${escapeHtml(
                                    fight.blue.name
                                )}
                            </h3>

                            <p>
                                ⚖️ ${fight.blue.weight} kg
                            </p>

                            <p>
                                📍 ${escapeHtml(
                                    fight.blue.district
                                )}
                            </p>

                            <p>
                                🏢 ${escapeHtml(
                                    fight.blue.club
                                )}
                            </p>


                            ${
                                blueWinner
                                    ? `
                                        <strong>
                                            🏆 YUTDI
                                        </strong>
                                    `
                                    : ""
                            }

                        </div>

                    </div>


                    <!-- 2 TA YUTDI BUTTON -->

                    <div class="fight-actions">

                        <button
                            class="btn red"

                            onclick="
                                setWinner(
                                    ${fight.id},
                                    ${fight.red.id}
                                )
                            "
                        >
                            🔴
                            ${escapeHtml(fight.red.name)}
                            YUTDI
                        </button>


                        <button
                            class="btn blue"

                            onclick="
                                setWinner(
                                    ${fight.id},
                                    ${fight.blue.id}
                                )
                            "
                        >
                            🔵
                            ${escapeHtml(fight.blue.name)}
                            YUTDI
                        </button>

                    </div>

                </div>
            `;

        }).join("");
}


// ==========================================
// FILTERLAR
// ==========================================

function updateFilters() {

    const weightFilter =
        document.getElementById(
            "weightFilter"
        );

    const districtFilter =
        document.getElementById(
            "districtFilter"
        );


    if (!weightFilter || !districtFilter) {
        return;
    }


    const oldWeight =
        weightFilter.value;


    const oldDistrict =
        districtFilter.value;


    const weights =
        [...new Set(
            fighters.map(
                fighter => fighter.weight
            )
        )]
        .sort((a, b) => a - b);


    const districts =
        [...new Set(
            fighters.map(
                fighter => fighter.district
            )
        )]
        .sort();


    weightFilter.innerHTML = `
        <option value="">
            Barcha vaznlar
        </option>

        ${weights.map(weight => `
            <option value="${weight}">
                ${weight} kg
            </option>
        `).join("")}
    `;


    districtFilter.innerHTML = `
        <option value="">
            Barcha tumanlar
        </option>

        ${districts.map(district => `
            <option value="${escapeHtml(district)}">
                ${escapeHtml(district)}
            </option>
        `).join("")}
    `;


    weightFilter.value = oldWeight;
    districtFilter.value = oldDistrict;
}


// ==========================================
// STATISTIKA
// ==========================================

function updateStats() {

    document.getElementById(
        "fighterCount"
    ).textContent = fighters.length;


    document.getElementById(
        "fightCount"
    ).textContent = fights.length;


    const finished =
        fights.filter(
            fight =>
                fight.winner !== null
        ).length;


    document.getElementById(
        "finishedCount"
    ).textContent = finished;


    document.getElementById(
        "waitingCount"
    ).textContent =
        fights.length - finished;
}


// ==========================================
// XAVFSIZ HTML
// ==========================================

function escapeHtml(text) {

    return String(text)

        .replaceAll("&", "&amp;")

        .replaceAll("<", "&lt;")

        .replaceAll(">", "&gt;")

        .replaceAll('"', "&quot;")

        .replaceAll("'", "&#039;");
}


// ==========================================
// TOAST
// ==========================================

function showToast(message) {

    const toast =
        document.getElementById("toast");


    if (!toast) return;


    toast.textContent = message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2200);
}


// ==========================================
// HAMMASINI YANGILASH
// ==========================================

function renderAll() {

    updateFilters();

    renderFighters();

    renderFights();

    updateStats();
}


// ==========================================
// START
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        selectColor("red");

        renderAll();

    }
);