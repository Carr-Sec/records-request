// Records Request page. MIT License, Carr-Sec.
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const R = window.RecordsRequest;
  const st = $("state");
  Object.entries(R.STATES).sort((a, b) => a[1].localeCompare(b[1])).forEach(([k, v]) => st.insertAdjacentHTML("beforeend", `<option value="${k}">${v}</option>`));
  $("topics").innerHTML = Object.entries(R.TOPICS).map(([k, t], i) => `<label class="ck"><input type="checkbox" value="${k}" ${i === 0 ? "checked" : ""}> ${t.label.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</label>`).join("");
  const d = new Date(); d.setFullYear(d.getFullYear() - 3); $("from").value = d.toISOString().slice(0, 10);

  let vendorsEdited = false;
  $("vendors").addEventListener("input", () => { vendorsEdited = true; });
  const topics = () => [...document.querySelectorAll("#topics input:checked")].map((x) => x.value);
  function syncVendors() { if (!vendorsEdited) $("vendors").value = [...new Set(topics().flatMap((k) => R.TOPICS[k].vendors.split(", ")))].join(", "); }

  let cur = { subject: "", body: "" };
  function render() {
    cur = R.build({ agency: $("agency").value, place: $("place").value, state: st.value, topics: topics(), vendors: $("vendors").value,
      extra: $("extra").value, from: $("from").value, to: $("to").value, feeWaiver: $("fee").checked, name: $("name").value, email: $("email").value, mail: $("mail").value });
    $("subject").textContent = cur.subject;
    $("letter").textContent = cur.body;
    $("law").textContent = st.value ? cur.law : "pick a state";
    const q = (($("agency").value || "") + " " + ($("place").value || "") + " " + (st.value ? R.STATES[st.value] : "")).trim() || "your city";
    $("findq").textContent = q;
    $("find").href = "https://duckduckgo.com/?q=" + encodeURIComponent(q + " public records request");
    const mail = "mailto:?subject=" + encodeURIComponent(cur.subject) + "&body=" + encodeURIComponent(cur.body);
    $("mailto").href = mail.length < 1900 ? mail : "mailto:?subject=" + encodeURIComponent(cur.subject) + "&body=" + encodeURIComponent("(Paste the letter here. It was copied to your clipboard.)");
  }
  $("form").addEventListener("input", (e) => { if (e.target.closest("#topics")) syncVendors(); render(); });
  $("form").addEventListener("change", (e) => { if (e.target.closest("#topics")) syncVendors(); render(); });
  $("mailto").addEventListener("click", () => { try { navigator.clipboard.writeText(cur.body); } catch (e) { } });
  $("copy").addEventListener("click", async () => {
    const t = "Subject: " + cur.subject + "\n\n" + cur.body;
    try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement("textarea"); a.value = t; document.body.appendChild(a); a.select(); document.execCommand("copy"); a.remove(); }
    $("copy").textContent = "Copied"; setTimeout(() => ($("copy").textContent = "Copy letter"), 1400);
  });
  $("dl").addEventListener("click", () => {
    const blob = new Blob(["Subject: " + cur.subject + "\r\n\r\n" + cur.body.replace(/\n/g, "\r\n")], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "records-request-" + (($("place").value || "city").toLowerCase().replace(/[^a-z0-9]+/g, "-")) + ".txt";
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  });
  syncVendors(); render();
})();
