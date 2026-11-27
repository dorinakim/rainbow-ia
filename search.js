const input = document.querySelector("#query");
const status = document.querySelector("#status");
const resultList = document.querySelector("#results");
const query = (new URLSearchParams(location.search).get("q") ?? "").trim();
input.value = query;

if (query) {
  const terms = query.toLowerCase().split(/\s+/);
  const matches = pages.filter(([title, , content]) => {
    const text = `${title} ${content}`.toLowerCase();
    return terms.every(term => text.includes(term));
  });

  status.textContent = `검색 결과 ${matches.length}건`;
  for (const [title, path] of matches) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = path;
    link.textContent = title;
    item.append(link);
    resultList.append(item);
  }
}
