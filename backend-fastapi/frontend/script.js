const API = "http://localhost:8000/api";

async function loadDashboard() {
    try {
        const [itemsRes, lowRes, locRes, invRes] = await Promise.all([
            fetch(`${API}/items`),
            fetch(`${API}/inventory/lowstock`),
            fetch(`${API}/locations`),
            fetch(`${API}/inventory`)
        ]);
        const items = await itemsRes.json();
        const lowStock = await lowRes.json();
        const locations = await locRes.json();
        const inventory = await invRes.json();

        document.getElementById('total-items').innerText = items.length;
        document.getElementById('low-stock').innerText = lowStock.length;
        document.getElementById('total-locations').innerText = locations.length;

        const tbody = document.getElementById('inventory-table');
        tbody.innerHTML = inventory.map(inv => `
            <tr>
                <td>${inv.item ? inv.item.name : inv.itemName || 'N/A'}</td>
                <td>${inv.item ? inv.item.category : inv.category || 'N/A'}</td>
                <td>${inv.location ? inv.location.name : inv.locationName || 'N/A'}</td>
                <td>${inv.quantity}</td>
                <td class="status-${inv.status?.toLowerCase()}">${inv.status}</td>
            </tr>
        `).join('');
    } catch (err) {
        console.error("API error:", err);
    }
}

async function searchItem() {
    const query = document.getElementById('search-input').value;
    const res = await fetch(`${API}/items`);
    const items = await res.json();
    const filtered = items.filter(i =>
        i.name.toLowerCase().includes(query.toLowerCase()) ||
        i.category.toLowerCase().includes(query.toLowerCase())
    );
    const resultDiv = document.getElementById('search-results');
    resultDiv.innerHTML = filtered.length === 0
        ? '<p>No items found</p>'
        : filtered.map(i => `
            <div class="item-card">
                <b>${i.name}</b>
                <span>📁 ${i.category}</span>
                <span>📝 ${i.description || 'N/A'}</span>
                <span>⚠️ Reorder at: ${i.reorderPoint}</span>
            </div>`).join('');
}

window.onload = loadDashboard;