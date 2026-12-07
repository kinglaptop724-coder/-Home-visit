/* จำลอง google.script.run ให้เรียก Google Apps Script Web App ผ่าน fetch (doPost) ได้
   ใช้เมื่อโฮสต์หน้าเว็บบน GitHub Pages — ไม่ต้องแก้โค้ดส่วนอื่นของ index.html */
(function () {
  if (window.google && window.google.script && window.google.script.run) return; // รันอยู่ใน GAS จริง ไม่ต้องใช้ shim

  var LOCAL = {
    // ลิงก์สำหรับแชร์ (ลายเซ็น/สมาชิกครัวเรือน) ให้ชี้กลับมาที่หน้าเว็บนี้
    getWebAppUrl: function () { return location.origin + location.pathname; }
  };

  function call(fn, args) {
    if (LOCAL[fn]) return Promise.resolve(LOCAL[fn].apply(null, args));
    var url = (window.APP_CONFIG && window.APP_CONFIG.GAS_URL) || "";
    if (!url) return Promise.reject(new Error("ยังไม่ได้ตั้งค่า GAS_URL ในไฟล์ config.js"));
    return fetch(url, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // text/plain = ไม่เกิด CORS preflight
      body: JSON.stringify({ fn: fn, args: args })
    }).then(function (r) {
      if (!r.ok) throw new Error("เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ (" + r.status + ")");
      return r.json();
    }).then(function (j) {
      if (!j || !j.ok) throw new Error((j && j.error) || "เกิดข้อผิดพลาดจากเซิร์ฟเวอร์");
      return j.result;
    });
  }

  function makeRunner(ok, fail) {
    return new Proxy({}, {
      get: function (_, name) {
        if (name === "withSuccessHandler") return function (f) { return makeRunner(f, fail); };
        if (name === "withFailureHandler") return function (f) { return makeRunner(ok, f); };
        if (name === "withUserObject") return function () { return makeRunner(ok, fail); };
        if (typeof name !== "string" || name === "then") return undefined;
        return function () {
          var args = Array.prototype.slice.call(arguments);
          call(name, args).then(
            function (res) { if (ok) ok(res); },
            function (err) { if (fail) fail(err); else console.error("[GAS]", name, err); }
          );
        };
      }
    });
  }

  window.google = window.google || {};
  window.google.script = { run: makeRunner(null, null), host: { close: function () {} } };
})();
