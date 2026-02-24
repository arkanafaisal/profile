const sheetLink = "https://docs.google.com/spreadsheets/d/1mvVN3Ug5a8NASNCZCiGFpSS9m3_a20dcq33nuXdoGYU/edit?usp=sharing"
const profileLink = toFetchableSheetUrl(sheetLink, 0)
const skillsLink = toFetchableSheetUrl(sheetLink, 1057131777)
const servicesLink = toFetchableSheetUrl(sheetLink, 648856689)
const projectsLink = toFetchableSheetUrl(sheetLink, 2024537112)
// getData()


async function getData() {
    const skills = await setSkillsData()
    const projects = await setProjectsData()
    const services = await setServicesData()
    const nav = {
        links: [
            { name: "Services", href: "services" }, 
            { name: "Projects", href: "projects" }
        ],
        cta: "Get in Touch",
        ctaLink: "contact"
    }
    
    const data = await fetchData(profileLink)
    const heroSectionIndex = 0
    const contactSectionIndex = 6

    const hero = {
        fullName: data[heroSectionIndex+2][0],
        position: data[heroSectionIndex+2][1],
        img: toDriveThumbnail(data[heroSectionIndex+2][2]) + "&sz=w1920",
        description: data[heroSectionIndex+2][3]
    }

    const contact = {
        title: data[contactSectionIndex+2][0], 
        subtitle: data[contactSectionIndex+2][1],
        email: data[contactSectionIndex+2][2],
        socials: [
            { name: "WhatsApp", url: data[contactSectionIndex+2][3], icon: data[contactSectionIndex+3][3] },
            { name: "Instagram", url: data[contactSectionIndex+2][4], icon: data[contactSectionIndex+3][4] },
            { name: "LinkedIn", url: data[contactSectionIndex+2][5], icon: data[contactSectionIndex+3][5] },
            { name: "GitHub", url: data[contactSectionIndex+2][6], icon: data[contactSectionIndex+3][6] }
        ],
        copyright: `© ${new Date().getFullYear()} ${hero.fullName}. All Rights Reserved.`
    }

    const portfolioData = {
        nav,
        hero,
        services,       
        skills,
        projects,
        contact
    }

    console.log(portfolioData)
}


const portfolioData = {
    "nav": {
        "links": [
            {
                "name": "Services",
                "href": "services"
            },
            {
                "name": "Projects",
                "href": "projects"
            }
        ],
        "cta": "Get in Touch",
        "ctaLink": "contact"
    },
    "hero": {
        "fullName": "Arkana Faisal Ridho",
        "position": "Full Stack Developer",
        "img": "https://drive.google.com/thumbnail?id=1WGbDy0mzSf6tiHWxEY5lkDGETdD4G5KK&sz=w1920",
        "description": "I help transform ideas into dependable websites people can rely on, with a focus on scalable SaaS products and interactive web applications."
    },
    "services": [
        {
            "id": 1,
            "icon": "layout",
            "title": "Custom Websites",
            "desc": "A website built exactly the way you want it."
        },
        {
            "id": 2,
            "icon": "smartphone",
            "title": "Responsive Design",
            "desc": "Looks great on phones, tablets, and computers."
        },
        {
            "id": 3,
            "icon": "sliders-horizontal",
            "title": "Extra Features",
            "desc": "AI chat, payments, WhatsApp, and Google Sheets."
        },
        {
            "id": 4,
            "icon": "refresh-cw",
            "title": "Maintenance & Support",
            "desc": "Help with updates, fixes, and ongoing support."
        }
    ],
    "skills": [
        {
            "name": "React",
            "icon": "atom"
        },
        {
            "name": "Express",
            "icon": "server-cog"
        },
        {
            "name": "Node.js",
            "icon": "server"
        },
        {
            "name": "MySQL",
            "icon": "database"
        },
        {
            "name": "Redis",
            "icon": "layers"
        },
        {
            "name": "Nginx",
            "icon": "activity"
        },
        {
            "name": "Tailwind",
            "icon": "wind"
        },
        {
            "name": "Git",
            "icon": "git-branch"
        },
        {
            "name": "VPS (ubuntu)",
            "icon": "terminal"
        }
    ],
    "projects": [
        {
            "id": 1,
            "title": "Vocab Quiz",
            "category": "Web Education",
            "img": "https://lh3.googleusercontent.com/d/1yvPAQ_oBYRLCd4Nkk6OnqPsJDENVUrmK",
            "imgSelected": "https://lh3.googleusercontent.com/d/1v9jrGafS0T8GRFwjF5sXEG-b_UfpdUva",
            "description": "A vocabulary quiz platform that helps users improve their English word knowledge through multiple-choice meaning questions, featuring score tracking, streaks, and a leaderboard system.",
            "webLink": "https://vocab.arkanafaisal.my.id",
            "stack": [
                "React",
                "Express",
                "MySQL"
            ],
            "result": "Usable for teaching method"
        },
        {
            "id": 2,
            "title": "Databox",
            "category": "SaaS Platform",
            "img": "https://lh3.googleusercontent.com/d/1ZOLygrVPiV_eEC80xkmQDo9ynscobioW",
            "imgSelected": "https://lh3.googleusercontent.com/d/1hJ42-Rb0yfbpclGW2d-gni4BFWqH4EuU",
            "description": "A lightweight text storage service for quickly saving and retrieving small pieces of text—like presentation links—without logging in or opening other platforms.",
            "webLink": "https://databox.arkanafaisal.my.id",
            "stack": [
                "VanillaJs",
                "Express",
                "MySQL"
            ],
            "result": "Self or team use"
        },
        {
            "id": 3,
            "title": "PortFolio",
            "category": "Services Branding",
            "img": "https://lh3.googleusercontent.com/d/1saPZDDM6lAJZCKiMNpDV2Dqmwr34mgPo",
            "imgSelected": "https://lh3.googleusercontent.com/d/1saPZDDM6lAJZCKiMNpDV2Dqmwr34mgPo",
            "description": "A personal portfolio website built to showcase selected projects, skills, and experiences in a clear and accessible way, allowing visitors to quickly understand the work and ideas behind each creation.\r",
            "webLink": "#",
            "stack": [
                "VanillaJs",
                " googleSheet"
            ],
            "result": "Increase Client Trust"
        }
    ],
    "contact": {
        "title": "Let's build something \\nremarkable.",
        "subtitle": "Currently available for select freelance opportunities.",
        "email": "arkana.faisal.r@gmail.com",
        "socials": [
            {
                "name": "WhatsApp",
                "url": "https://wa.me/6285791572090",
                "icon": "message-circle"
            },
            {
                "name": "Instagram",
                "url": "https://www.instagram.com/arkanafrrr",
                "icon": "instagram"
            },
            {
                "name": "LinkedIn",
                "url": "https://linkedin.com/in/arkana-faisal-ridho-8a4085344/",
                "icon": "linkedin"
            },
            {
                "name": "GitHub",
                "url": "https://github.com/arkanafaisal",
                "icon": "github"
            }
        ],
        "copyright": "© 2026 Arkana Faisal Ridho. All Rights Reserved."
    }
}
















async function setServicesData(){
    const data = await fetchData(servicesLink)

    const formatted = []
    for(let i = 1; i < data.length; i++){
        row = data[i]
        formatted.push({
            id: i,
            icon: row[0],
            title: row[1],
            desc: row[2]
        })
    }

    return formatted
}

async function setProjectsData(){
    const data = await fetchData(projectsLink)
    
    const formatted = []
    for(let i = 1; i < data.length; i++){
        const row = data[i]
        formatted.push({
            id: i,
            title: row[0],
            category: row[1],
            img: toDriveCDN(row[2]),
            imgSelected: toDriveCDN(row[3]),
            description: row[4],
            webLink: row[5],
            stack: row[6].split(","),
            result: row[7]
        })
    }

    return formatted
}

async function setSkillsData(){
    const data = await fetchData(skillsLink)
    
    const formatted = []
    for(let i = 1; i < data.length; i++){
        row = data[i]
        formatted.push({
            name: row[0],
            icon: row[1]
        })
    }
    return formatted
}

async function fetchData(link) {
    const response = await fetch(link)
    const result = await response.text()
    const data = Papa.parse(result).data

    return data
}



function toFetchableSheetUrl(url, gid = 0) {
  const match = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
  if (!match) return null;
  const id = match[1];
  return `https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`;
}


function toDriveThumbnail(url) {
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
  if (!match) return null;
  const id = match[1];
  return `https://drive.google.com/thumbnail?id=${id}`;
}

function toDriveCDN(url) {
  if (!url) return null;

  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
  if (!match) return null;

  const id = match[1];
  return `https://lh3.googleusercontent.com/d/${id}`;
}