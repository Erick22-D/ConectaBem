async function updateCount() {
  try {
    const res = await fetch('/api/institutions');
    const data = await res.json();
    const el = document.getElementById('counter');
    el.innerText = '👥 Instituições cadastradas: ' + data.length;
  } catch (e) {
    console.warn(e);
  }
}
updateCount();
