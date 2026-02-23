const monthsData = {
    winter: ["Декабрь", "Январь", "Февраль"],
    spring: ["Март", "Апрель", "Май"],
    summer: ["Июнь", "Июль", "Август"],
    autumn: ["Сентябрь", "Октябрь", "Ноябрь"]
};

const myBirthdayMonth = "Февраль";

function showSeason(season) {
    const container = document.getElementById("monthsContainer");
    container.innerHTML = "";

    const backgrounds = {
        winter: "url('https://images.unsplash.com/photo-1483664852095-d6cc6870702d')",
        spring: "url('https://images.unsplash.com/photo-1490750967868-88aa4486c946')",
        summer: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
        autumn: "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')"
    };

    document.body.style.backgroundImage = backgrounds[season];

    monthsData[season].forEach((month, index) => {
        const div = document.createElement("div");
        div.classList.add("month", season);
        div.style.animationDelay = `${index * 0.1}s`;

        if (month === myBirthdayMonth) {
            div.classList.add("birthday");
            div.innerHTML = `${month} <br><span class="birthday-date">27 🎁</span>`;
        } else {
            div.textContent = month;
        }

        container.appendChild(div);
    });
}