// Initial Data
let jobs = [
    { id: 1, companyName: "Google", position: "Frontend Developer", location: "Mountain View, CA", type: "Full-time", salary: "$120k - $150k", description: "Work on world-class search engines and user interfaces.", status: "all" },
    { id: 2, companyName: "Meta", position: "Product Designer", location: "Remote", type: "Contract", salary: "$90k - $110k", description: "Design the future of social connection in the metaverse.", status: "all" },
    { id: 3, companyName: "Amazon", position: "Backend Engineer", location: "Seattle, WA", type: "Full-time", salary: "$130k - $160k", description: "Scale cloud infrastructure for millions of active users.", status: "all" },
    { id: 4, companyName: "Netflix", position: "UI/UX Researcher", location: "Los Gatos, CA", type: "Full-time", salary: "$140k - $180k", description: "Analyze user behavior to improve content discovery.", status: "all" },
    { id: 5, companyName: "Tesla", position: "Software Engineer", location: "Austin, TX", type: "On-site", salary: "$110k - $140k", description: "Develop autopilot software and energy solutions.", status: "all" },
    { id: 6, companyName: "Spotify", position: "Mobile Developer", location: "Stockholm", type: "Hybrid", salary: "$100k - $130k", description: "Create seamless audio experiences for global listeners.", status: "all" },
    { id: 7, companyName: "Adobe", position: "Creative Developer", location: "San Jose, CA", type: "Full-time", salary: "$115k - $145k", description: "Build tools that empower creators worldwide.", status: "all" },
    { id: 8, companyName: "Airbnb", position: "Data Scientist", location: "Remote", type: "Full-time", salary: "$125k - $155k", description: "Use data to make travel more accessible and unique.", status: "all" },
];

let currentTab = 'all';

// Initialize
render();

function switchTab(tab, event) {
    currentTab = tab;
    // Update active UI
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('tab-active'));
    event.target.classList.add('tab-active');
    
    // Update Section Title
    const titleMap = { 'all': 'Available Jobs', 'interview': 'Interview Invitations', 'rejected': 'Archive' };
    document.getElementById('section-title').innerText = titleMap[tab];
    
    render();
}

function updateStatus(id, newStatus) {
    const job = jobs.find(j => j.id === id);
    if (job) {
        job.status = newStatus;
        render();
    }
}

function deleteJob(id) {
    jobs = jobs.filter(j => j.id !== id);
    render();
}

function render() {
    const container = document.getElementById('job-container');
    const filteredJobs = currentTab === 'all' ? jobs : jobs.filter(j => j.status === currentTab);
    
    // Update Dashboard Counts
    document.getElementById('stat-total').innerText = jobs.length;
    document.getElementById('stat-interview').innerText = jobs.filter(j => j.status === 'interview').length;
    document.getElementById('stat-rejected').innerText = jobs.filter(j => j.status === 'rejected').length;
    document.getElementById('section-count').innerText = filteredJobs.length;

    // Handle Empty State
    if (filteredJobs.length === 0) {
        container.innerHTML = `
            <div class="col-span-full flex flex-col items-center py-20 text-center">
                <img src="https://cdn-icons-png.flaticon.com/512/7486/7486744.png" class="w-32 mb-4 opacity-20">
                <h3 class="text-xl font-bold text-gray-400">No Jobs Available</h3>
                <p class="text-gray-400">You haven't added any jobs to this category yet.</p>
            </div>
        `;
        return;
    }

    // Render Cards
    container.innerHTML = filteredJobs.map(job => `
        <div class="card bg-white shadow-xl border border-gray-100 relative group">
            <button onclick="deleteJob(${job.id})" class="btn btn-circle btn-xs btn-error absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <i class="fa-solid fa-xmark text-white"></i>
            </button>
            <div class="card-body">
                <div class="flex justify-between items-start">
                    <div>
                        <h2 class="card-title text-primary">${job.position}</h2>
                        <p class="text-sm font-semibold text-gray-500">${job.companyName}</p>
                    </div>
                    <div class="badge badge-outline">${job.type}</div>
                </div>
                <p class="text-sm text-gray-600 my-2">${job.description}</p>
                <div class="flex items-center gap-2 text-xs text-gray-500 mb-4">
                    <span><i class="fa-solid fa-location-dot"></i> ${job.location}</span>
                    <span><i class="fa-solid fa-money-bill-wave"></i> ${job.salary}</span>
                </div>
                <div class="card-actions justify-end mt-2">
                    <button onclick="updateStatus(${job.id}, 'interview')" class="btn btn-sm ${job.status === 'interview' ? 'btn-success text-white' : 'btn-outline btn-success'}">Interview</button>
                    <button onclick="updateStatus(${job.id}, 'rejected')" class="btn btn-sm ${job.status === 'rejected' ? 'btn-error text-white' : 'btn-outline btn-error'}">Rejected</button>
                </div>
            </div>
        </div>
    `).join('');
}