(() => {
  // src/i18n.js
  var preference = "k6.language:" + new URL("./", document.baseURI).pathname;
  var language = "ru";
  try {
    if (localStorage.getItem(preference) === "en") language = "en";
  } catch {
  }
  document.documentElement.lang = language;
  function chooseLanguage(value) {
    language = value;
    document.documentElement.lang = value;
    try {
      localStorage.setItem(preference, value);
    } catch {
    }
  }
  var tr = (ru, en) => language === "en" ? en : ru;
  var messages = {
    "\u041F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442\u0441\u044F Host \u0432 \u043E\u0434\u043D\u043E\u0439 \u0442\u0430\u0431\u043B\u0438\u0446\u0435: ": "Duplicate Host rows in the same table: ",
    "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 Host \u0431\u0435\u0437 \u043F\u0440\u043E\u0442\u043E\u043A\u043E\u043B\u0430 \u0438 \u043F\u0443\u0442\u0438, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 api.example.org:8443. \u0428\u0430\u0433 \u2014 ": "Enter Host without a scheme or path, e.g. api.example.org:8443. Step \u2014 ",
    "\u041F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442\u0441\u044F Authorization \u0432 \u043E\u0434\u043D\u043E\u0439 \u0442\u0430\u0431\u043B\u0438\u0446\u0435: ": "Duplicate Authorization rows in the same table: ",
    "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 OAuth \u0432 setup \u0434\u043B\u044F \u0448\u0430\u0433\u0430: ": "Enable OAuth setup for step: ",
    "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 Bearer-\u0442\u043E\u043A\u0435\u043D \u0448\u0430\u0433\u0430: ": "Check the Bearer token for step: ",
    "\u041F\u0443\u0441\u0442\u043E\u0439 Authorization. \u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0441\u0442\u0440\u043E\u043A\u0443: ": "Fill in or disable the empty Authorization row: ",
    "\u0414\u043B\u044F \u0440\u0430\u0437\u043D\u044B\u0445 API \u044F\u0432\u043D\u043E \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 OAuth \u0438\u043B\u0438 \u0440\u0435\u0436\u0438\u043C \u0431\u0435\u0437 Authorization: ": "For different APIs, explicitly select OAuth or Omit Authorization: ",
    "Origin \u0437\u0430\u043F\u0440\u043E\u0441\u0430 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D \u043D\u0430 \u044D\u0442\u043E\u043C runner: ": "Request origin is not allowed on this runner: ",
    "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F HTTP(S) URL \u0431\u0435\u0437 \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0433\u043E \u043F\u0430\u0440\u043E\u043B\u044F: ": "Enter an HTTP(S) URL without embedded credentials for ",
    "\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0435\u0434\u0438\u043D\u0438\u0446\u0443 \u0432\u0440\u0435\u043C\u0435\u043D\u0438, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 30s \u0438\u043B\u0438 1m30s": "Include a duration unit, for example 30s or 1m30s.",
    "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 executor": "Unknown executor",
    "\u041D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0435 \u043F\u043E\u043B\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438: ": "Invalid load fields: ",
    "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u043F\u043E\u043B\u0435 ": "Invalid field: ",
    "\u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D \u043B\u0438\u043C\u0438\u0442 VU runner": "The runner VU limit was exceeded.",
    "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u044D\u0442\u0430\u043F\u044B \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438": "Add at least one load stage.",
    "\u0423 \u044D\u0442\u0430\u043F\u0430 \u0442\u0440\u0435\u0431\u0443\u044E\u0442\u0441\u044F duration \u0438 \u0446\u0435\u043B\u043E\u0435 target \u2265 0": "Each stage needs a duration and an integer target \u2265 0.",
    "\u042D\u0442\u0430\u043F \u0432\u044B\u0448\u0435 \u043B\u0438\u043C\u0438\u0442\u0430 VU": "A stage exceeds the VU limit.",
    "duration \u0434\u043E\u043B\u0436\u043D\u0430 \u0431\u044B\u0442\u044C \u2265 1s": "Duration must be at least 1s.",
    "iterations \u0438 maxDuration \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u043C\u0438": "Iterations and maxDuration must be positive.",
    "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 preAllocatedVUs \u0438 timeUnit": "Check preAllocatedVUs and timeUnit.",
    "maxVUs \u043C\u0435\u043D\u044C\u0448\u0435 \u0447\u0438\u0441\u043B\u0430 VU": "maxVUs is below the required VU count.",
    "\u041D\u0443\u0436\u0435\u043D \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D VU": "At least one VU is required.",
    "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D HTTP-\u0448\u0430\u0433": "Enable at least one HTTP step.",
    "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u044F \u0432\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u044B\u0445 \u0448\u0430\u0433\u043E\u0432 \u0434\u043E\u043B\u0436\u043D\u044B \u0440\u0430\u0437\u043B\u0438\u0447\u0430\u0442\u044C\u0441\u044F": "Enabled steps must have unique names.",
    "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u043F\u0443\u0442\u044C \u043A \u0442\u043E\u043A\u0435\u043D\u0443": "Invalid token path.",
    "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A": "Invalid HTTP header.",
    "\u041F\u0443\u0441\u0442\u043E\u0435 \u0438\u043C\u044F query-\u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u0430": "Enter a query parameter name.",
    "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435: ": "Unknown variables: ",
    "\u0410\u0433\u0440\u0435\u0433\u0430\u0442 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u043C\u0435\u0442\u0440\u0438\u043A\u0435": "The selected metric does not support this aggregation.",
    "\u041D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0435 \u0442\u0435\u0433\u0438 threshold": "Invalid threshold tags.",
    "\u041D\u0430\u0440\u0443\u0448\u0435\u043D threshold": "A threshold failed.",
    "\u041E\u0448\u0438\u0431\u043A\u0430 k6, \u0441\u043C. \u043A\u043E\u043D\u0441\u043E\u043B\u044C": "k6 failed. Check the console.",
    "\u041E\u0448\u0438\u0431\u043A\u0430 OAuth \u0432 setup": "OAuth setup failed.",
    "\u041D\u0430 runner \u0437\u0430\u043D\u044F\u0442\u044B \u0432\u0441\u0435 \u0441\u043B\u043E\u0442\u044B": "All runner slots are busy.",
    "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0433\u043E\u043D\u044B \u2014 \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442 \u0431\u044E\u0434\u0436\u0435\u0442 \u043F\u0430\u043C\u044F\u0442\u0438": "The memory limit has been reached. Clear completed runs.",
    "\u041F\u0440\u043E\u0433\u043E\u043D \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442": "Run not found.",
    "\u041F\u0440\u043E\u0433\u043E\u043D \u0435\u0449\u0451 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442": "The run is still active.",
    "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E": "Controls are unavailable.",
    "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u043E\u0441\u044C. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u0443": "The run state changed. Retry the command.",
    "\u041D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0435 VU \u0438\u043B\u0438 maxVUs": "Invalid VUs or maxVUs.",
    "\u041A\u0430\u043D\u0430\u043B \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F k6 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D": "The k6 control channel is temporarily unavailable.",
    "k6 \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u043B \u043A\u043E\u043C\u0430\u043D\u0434\u0443: ": "k6 rejected the command: ",
    "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0437\u0430\u043F\u0440\u043E\u0441": "Request too large.",
    "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0432\u0445\u043E\u0434 \u043D\u0430 runner.": "Sign in to the runner again.",
    "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0432\u0445\u043E\u0434 \u043D\u0430 runner": "Sign in to the runner.",
    "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u0438\u043B\u0438 runner \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B \u0441\u0432\u043E\u044E \u043F\u043E\u0434\u043B\u0438\u043D\u043D\u043E\u0441\u0442\u044C.": "Incorrect password or runner verification failed.",
    "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C": "Incorrect password.",
    "\u041F\u0430\u0440\u043E\u043B\u044C \u0438\u0437\u043C\u0435\u043D\u0451\u043D": "The password has changed.",
    "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043A\u043E\u0434\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u043A\u043B\u0438\u0435\u043D\u0442\u0430": "Invalid recovery code format.",
    "\u041A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u043D\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u043D\u0430 \u044D\u0442\u043E\u043C \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440\u0435 runner": "This recovery code is not valid for this runner instance.",
    "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443": "Too many attempts. Try again in a minute.",
    "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u0437\u0436\u0435.": "Too many attempts. Try again later.",
    "\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0435\u0441\u0441\u0438\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430. \u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0441\u043D\u043E\u0432\u0430.": "The local session ended. Sign in again.",
    "\u041D\u043E\u0432\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 \u043F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u0438\u0442 \u0434\u0440\u0443\u0433\u043E\u043C\u0443 runner. \u041F\u0435\u0440\u0435\u043D\u043E\u0441 \u043E\u0442\u043C\u0435\u043D\u0451\u043D.": "The new address belongs to a different runner. The move was cancelled.",
    "\u041A\u043B\u044E\u0447 \u044D\u0442\u043E\u0433\u043E runner \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u0441\u043E\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0435, \u0435\u0441\u043B\u0438 \u0432\u044B \u043C\u0435\u043D\u044F\u043B\u0438 \u043A\u043B\u044E\u0447 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0441\u043E\u0437\u0434\u0430\u0432\u0430\u043B\u0438 \u0442\u043E\u043C.": "The runner key changed. Confirm pairing if you changed the key or recreated the volume.",
    "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u043E\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u044F \u043D\u0430 runner": "Runner pairing failed.",
    "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u043B\u044E\u0447 \u0440\u0430\u043D\u043D\u0435\u0440\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u0440\u0430\u0432\u0430 \u043D\u0430 \u043A\u0430\u0442\u0430\u043B\u043E\u0433 \u043A\u043B\u044E\u0447\u0435\u0439 PWA.": "Failed to save the runner key. Check permissions on the PWA keys directory.",
    "\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 runner. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0430\u0434\u0440\u0435\u0441, \u043F\u043E\u0440\u0442 \u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0441\u0442\u044C HTTPS.": "Runner unreachable. Check the address, port and HTTPS endpoint.",
    "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 runner \u0434\u043E \u0432\u0435\u0440\u0441\u0438\u0438 \u0441 \u0441\u043E\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0435\u043C.": "Update the runner to a version with password pairing.",
    "\u041F\u043E \u044D\u0442\u043E\u043C\u0443 \u0430\u0434\u0440\u0435\u0441\u0443 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0430 \u0434\u0440\u0443\u0433\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u043E\u0440\u0442 \u0440\u0430\u043D\u043D\u0435\u0440\u0430 \u0438 \u0430\u0434\u0440\u0435\u0441 \u0442\u0443\u043D\u043D\u0435\u043B\u044F.": "Unexpected page. Check the runner port and tunnel URL.",
    "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438\u043B\u0438 \u0444\u043E\u0440\u043C\u0430\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 runner.": "Invalid data or runner response format."
  };
  function message(text) {
    if (language === "ru" || !text) return text;
    if (Object.hasOwn(messages, text)) return messages[text];
    for (const [prefix3, translation] of Object.entries(messages)) {
      if (prefix3.endsWith(" ") && text.startsWith(prefix3))
        return translation + text.slice(prefix3.length);
    }
    return text.replace(
      /^Runner отклонил адрес PWA\. Добавьте (.+) в RUNNER_PWA_ORIGINS и пересоздайте runner\.$/,
      "Add $1 to RUNNER_PWA_ORIGINS and recreate the runner."
    ).replace(
      /^(.+) отклонил соединение\. Проверьте статус runner и публикацию порта\..*$/,
      "Connection refused by $1. Check the runner and its published port."
    ).replace(
      /^(.+) не ответил за 20 секунд\..*$/,
      "Connection to $1 timed out. Check routing and port access."
    ).replace(
      /^Не удалось определить IP для (.+)\. Проверьте имя и DNS\.$/,
      "Could not resolve $1. Check the host name and DNS."
    ).replace(
      /^Ошибка TLS на (.+)\. Проверьте HTTPS-порт раннера или туннеля\.$/,
      "TLS failure at $1. Check the HTTPS port or tunnel."
    ).replace(
      /^Сеть недоступна для (.+)\. Проверьте адрес и маршрут до раннера\.$/,
      "Network unavailable for $1. Check the address and route."
    );
  }

  // src/client.js
  var prefix = "/api/v1";
  function address(input) {
    let val = input.trim();
    const shorthand = !val.includes("://");
    if (shorthand) val = "https://" + val;
    const u = new URL(val);
    if (u.protocol !== "https:" || u.username || u.password || u.search || u.hash || u.pathname !== "/")
      throw Error(
        tr(
          "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 IP \u0438\u043B\u0438 HTTPS-\u0430\u0434\u0440\u0435\u0441 runner \u0431\u0435\u0437 \u043F\u0443\u0442\u0438.",
          "Enter an IP or HTTPS runner address without a path."
        )
      );
    if (shorthand && !u.port && !/^https:\/\/[^/]+:443\/?$/i.test(val))
      u.port = "8443";
    return u.origin;
  }
  var pairedLauncher = location.protocol === "http:" && globalThis.k6ConsoleBridge === true && ["127.0.0.1", "localhost"].includes(location.hostname);
  var links = /* @__PURE__ */ new Map();
  async function local(path, data, signal) {
    const response = await fetch("/bridge/" + path, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-K6-Local": "1" },
      body: JSON.stringify(data),
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      signal
    });
    const result = response.status === 204 ? null : await response.json();
    if (!response.ok) {
      const error = Error(
        result?.detail || tr("\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043B\u0438\u0435\u043D\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D.", "The local client is unavailable.")
      );
      error.status = response.status;
      error.changed = result?.changed;
      throw error;
    }
    return result;
  }
  async function pair(url, password, previous, replace2) {
    return local("pair", { url, password, previous, replace: replace2 });
  }
  function closeLink(token, pendingChannel) {
    const handle = links.get(token) || pendingChannel?.handle;
    links.delete(token);
    if (handle) local("close", { handle }).catch(() => {
    });
  }
  if (pairedLauncher)
    window.addEventListener("pagehide", (e) => {
      if (e.persisted) return;
      for (const handle of links.values())
        fetch("/bridge/close", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-K6-Local": "1" },
          body: JSON.stringify({ handle }),
          keepalive: true,
          credentials: "omit"
        }).catch(() => {
        });
    });
  async function pairedLogin(channel, code) {
    const result = await local("call", {
      handle: channel.handle,
      method: "POST",
      path: "/auth/login",
      body: code ? { clientKey: code } : {}
    });
    links.set(result.accessToken, channel.handle);
    return result;
  }
  async function call(url, token, path, options = {}) {
    const { body, key, method = "GET", signal, stream } = options;
    if (pairedLauncher) {
      const handle = links.get(token);
      if (!handle)
        throw Object.assign(
          Error(tr("\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0432\u0445\u043E\u0434 \u043D\u0430 runner.", "Sign in to the runner again.")),
          { status: 401 }
        );
      return local("call", { handle, path, method, body, key, token }, signal);
    }
    const headers = { Accept: stream ? "text/event-stream" : "application/json" };
    if (token) headers.Authorization = "Bearer " + token;
    if (key) headers["Idempotency-Key"] = key;
    if (body !== void 0) headers["Content-Type"] = "application/json";
    let r;
    try {
      r = await fetch(url + prefix + path, {
        method,
        headers,
        body: body === void 0 ? void 0 : JSON.stringify(body),
        signal,
        redirect: "error",
        cache: "no-store",
        credentials: "omit",
        referrerPolicy: "no-referrer"
      });
    } catch (e) {
      if (e.name === "AbortError") throw e;
      throw Error(
        tr(
          `\u041D\u0435\u0442 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 HTTPS \u0438 \u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 ${location.origin} \u0432 RUNNER_PWA_ORIGINS \u043D\u0430 runner.`,
          `Unable to connect. Check HTTPS and add ${location.origin} to RUNNER_PWA_ORIGINS on the runner.`
        )
      );
    }
    if (!r.ok) {
      const obj = await r.json().catch(() => ({}));
      const e = Error(obj.detail || "HTTP " + r.status);
      e.status = r.status;
      throw e;
    }
    const type = r.headers.get("Content-Type") || "";
    if (r.status !== 204 && !type.startsWith(headers.Accept))
      throw Error(
        tr(
          "\u0412\u043C\u0435\u0441\u0442\u043E API \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0430 \u0434\u0440\u0443\u0433\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 HTTPS-\u0430\u0434\u0440\u0435\u0441 \u0440\u0430\u043D\u043D\u0435\u0440\u0430 \u0438\u043B\u0438 \u0442\u0443\u043D\u043D\u0435\u043B\u044F.",
          "The server returned a different page. Check the HTTPS address of the runner or tunnel."
        )
      );
    return stream ? r : r.status === 204 ? null : r.json();
  }
  async function readStream(url, token, signal, onChange) {
    const r = await call(url, token, "/events", { stream: true, signal });
    const reader = r.body.getReader(), dec = new TextDecoder();
    let buffer = "";
    try {
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += dec.decode(value, { stream: true });
        let pos;
        while ((pos = buffer.indexOf("\n\n")) >= 0) {
          const frame = buffer.slice(0, pos);
          buffer = buffer.slice(pos + 2);
          const line = frame.split("\n").find((s) => s.startsWith("data: "));
          if (line) onChange(JSON.parse(line.slice(6)));
        }
      }
    } finally {
      reader.releaseLock();
    }
  }
  var bytes64 = (s) => Uint8Array.from(atob(s), (x) => x.charCodeAt(0));
  async function sync(url, token, signal, onChange) {
    if (!pairedLauncher && navigator.locks) {
      for (let slot = 0; slot < 3 && !signal.aborted; slot++) {
        const streamed = await navigator.locks.request(
          "k6-events:" + url + ":" + slot,
          { ifAvailable: true },
          async (lock) => {
            if (!lock) return false;
            await readStream(url, token, signal, onChange);
            return true;
          }
        );
        if (streamed) return;
      }
    }
    while (!signal.aborted) {
      const snapshot = await call(url, token, "/runs", { signal });
      if (signal.aborted) return;
      onChange(snapshot);
      await new Promise((resolve) => setTimeout(resolve, 1e3));
    }
  }
  var basePath = new URL("./", document.baseURI).pathname;
  var storageKey = (name) => basePath === "/" ? name : name + ":" + basePath;

  // src/schema.js
  var profiles = {
    "constant-vus": { vus: 1, duration: "30s" },
    "ramping-vus": {
      startVUs: 0,
      stages: [
        { duration: "10s", target: 2 },
        { duration: "10s", target: 0 }
      ],
      gracefulRampDown: "10s"
    },
    "shared-iterations": { vus: 1, iterations: 10, maxDuration: "1m" },
    "per-vu-iterations": { vus: 1, iterations: 10, maxDuration: "1m" },
    "constant-arrival-rate": {
      rate: 1,
      timeUnit: "1s",
      duration: "30s",
      preAllocatedVUs: 1,
      maxVUs: 2
    },
    "ramping-arrival-rate": {
      startRate: 0,
      timeUnit: "1s",
      stages: [{ duration: "10s", target: 2 }],
      preAllocatedVUs: 1,
      maxVUs: 2
    },
    "externally-controlled": { vus: 1, maxVUs: 2, duration: "1m" }
  };
  var hints = () => [
    tr("\u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E VU", "Constant number of VUs"),
    tr("\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043F\u043E \u044D\u0442\u0430\u043F\u0430\u043C", "Ramp VUs in stages"),
    tr("\u041E\u0431\u0449\u0438\u0435 \u0438\u0442\u0435\u0440\u0430\u0446\u0438\u0438", "Shared iterations"),
    tr("\u0418\u0442\u0435\u0440\u0430\u0446\u0438\u0438 \u043A\u0430\u0436\u0434\u043E\u0433\u043E VU", "Iterations per VU"),
    tr("\u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u043E\u0442\u0430", "Constant arrival rate"),
    tr("\u0427\u0430\u0441\u0442\u043E\u0442\u0430 \u043F\u043E \u044D\u0442\u0430\u043F\u0430\u043C", "Ramping arrival rate"),
    tr("\u0420\u0443\u0447\u043D\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 VU", "Manual VU control")
  ];
  var clone = (x) => JSON.parse(JSON.stringify(x));
  var makeLoad = (key) => ({
    executor: key,
    ...clone(profiles[key]),
    startTime: "0s",
    ...key === "externally-controlled" ? {} : { gracefulStop: "30s" },
    tags: {},
    env: {}
  });
  var row = (key = "", value = "") => ({ key, value, enabled: true });
  var runtimeDefaults = {
    webDashboard: true,
    noConnectionReuse: false,
    discardResponseBodies: false,
    quiet: false,
    insecureSkipTLSVerify: false
  };
  var step = (name = tr("\u0417\u0430\u043F\u0440\u043E\u0441 1", "Request 1")) => ({
    name,
    auth: { mode: "none", user: "", password: "", token: "" },
    enabled: true,
    method: "GET",
    url: "",
    path: "",
    headers: [],
    query: [],
    tags: {},
    body: { mode: "none", text: "", rows: [] },
    timeout: "30s",
    redirects: 0,
    correlation: false
  });
  function fresh(num) {
    const token = step("OAuth");
    Object.assign(token, {
      method: "POST",
      body: {
        mode: "form",
        text: "",
        rows: [
          row("grant_type", "client_credentials"),
          row("client_id"),
          row("client_secret"),
          row("scope")
        ]
      }
    });
    return {
      schemaVersion: 1,
      name: tr("\u041F\u0440\u043E\u0433\u043E\u043D ", "Run ") + num,
      scenarioKey: "main",
      load: makeLoad("constant-vus"),
      baseURL: "",
      headers: [],
      variables: {},
      requests: [step()],
      setupAuth: {
        enabled: false,
        request: token,
        basic: false,
        user: "",
        password: "",
        timeout: "60s",
        status: 0,
        tokenPath: "$.access_token",
        expiresInPath: "",
        tokenTypePath: ""
      },
      checks: [],
      thresholds: [],
      logging: "failed",
      runtime: { ...runtimeDefaults }
    };
  }
  var terminal = (s) => ["finished", "failed", "stopped", "killed"].includes(s);
  var states = () => ({
    starting: tr("\u0417\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0441\u044F", "Starting"),
    running: tr("\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F", "Running"),
    paused: tr("\u041D\u0430 \u043F\u0430\u0443\u0437\u0435", "Paused"),
    stopping: tr("\u041E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F", "Stopping"),
    finished: tr("\u0417\u0430\u0432\u0435\u0440\u0448\u0451\u043D", "Completed"),
    failed: tr("\u041E\u0448\u0438\u0431\u043A\u0430", "Failed"),
    stopped: tr("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D", "Stopped"),
    killed: tr("\u041F\u0440\u0435\u0440\u0432\u0430\u043D", "Interrupted")
  });
  var rid = () => crypto.randomUUID();
  async function literalAuthorization(step2, shared) {
    const enabled = (h) => h.enabled && h.key.toLowerCase() === "authorization";
    const header = step2.headers.find(enabled) || shared.find(enabled);
    if (!header || !header.value || /\{\{[\w.-]+\}\}/.test(header.value))
      return "";
    const value = header.value;
    if (/^authorization\s*:/i.test(value.trim()) || /^bearer\b/i.test(value.trim()) && (!/^Bearer +[\x21-\x7e]+$/i.test(value) || /["']/u.test(value))) {
      throw Error(
        tr(
          "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 Authorization. \u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 Bearer \u0438 \u0442\u043E\u043A\u0435\u043D \u0431\u0435\u0437 \u0438\u043C\u0435\u043D\u0438 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0430, \u043A\u0430\u0432\u044B\u0447\u0435\u043A \u0438 \u0441\u043A\u0440\u044B\u0442\u044B\u0445 \u043F\u0440\u043E\u0431\u0435\u043B\u043E\u0432. \u0428\u0430\u0433 \u2014 ",
          "Check Authorization. Paste Bearer and the token without a header name, quotes or hidden whitespace. Step \u2014 "
        ) + step2.name
      );
    }
    const hash = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(value)
    );
    return Array.from(
      new Uint8Array(hash),
      (b) => b.toString(16).padStart(2, "0")
    ).join("");
  }
  async function payload(spec) {
    const out = clone(spec);
    if (out.runtime && Object.keys(runtimeDefaults).every(
      (key) => (out.runtime[key] ?? runtimeDefaults[key]) === runtimeDefaults[key]
    ))
      delete out.runtime;
    if (!out.setupAuth.enabled) out.setupAuth = { enabled: false };
    else if (!out.setupAuth.basic) {
      delete out.setupAuth.user;
      delete out.setupAuth.password;
    }
    for (const s of [
      ...out.requests,
      ...out.setupAuth.enabled ? [out.setupAuth.request] : []
    ]) {
      const mode = s.auth.mode;
      if (mode === "bearer") s.auth = { mode, token: s.auth.token ?? "" };
      else if (["basic", "client-id"].includes(mode)) delete s.auth.token;
      else s.auth = { mode };
      delete s.auth.inputSHA256;
      if (s.enabled && s !== out.setupAuth.request && ["none", "basic", "client-id"].includes(mode)) {
        const digest = await literalAuthorization(s, out.headers);
        if (digest) s.auth.inputSHA256 = digest;
      }
      if (!["json", "raw"].includes(s.body.mode)) s.body.text = "";
      if (!["form", "multipart"].includes(s.body.mode)) s.body.rows = [];
    }
    return out;
  }

  // src/saved.jsx
  var { useEffect, useRef, useState } = React;
  var prefix2 = storageKey("k6.saved.v1") + "|";
  function readSaved() {
    const values = [];
    try {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(prefix2)) continue;
        try {
          const item = JSON.parse(localStorage.getItem(key));
          if (key === prefix2 + item.id && ["draft", "template"].includes(item.kind) && typeof item.name === "string" && item.spec.schemaVersion === 1 && Object.hasOwn(profiles, item.spec.load.executor) && Array.isArray(item.spec.requests) && item.spec.requests.length)
            values.push(item);
        } catch {
        }
      }
    } catch {
    }
    return values.sort((a, b) => b.updated - a.updated);
  }
  function useSaved() {
    const [items, setItems] = useState(readSaved);
    useEffect(() => {
      function refresh(e) {
        if (!e.key || e.key.startsWith(prefix2)) setItems(readSaved());
      }
      window.addEventListener("storage", refresh);
      return () => window.removeEventListener("storage", refresh);
    }, []);
    function write(item, previous) {
      const key = prefix2 + item.id;
      try {
        if (previous && JSON.parse(localStorage.getItem(key))?.version !== previous.version) {
          setItems(readSaved());
          return tr(
            "\u0417\u0430\u043F\u0438\u0441\u044C \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C \u0432 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0435\u0451 \u0437\u0430\u043D\u043E\u0432\u043E \u0438\u043B\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435 \u043A\u043E\u043F\u0438\u044E.",
            "This item changed in another tab. Reopen it or save a copy."
          );
        }
        if (item.spec) localStorage.setItem(key, JSON.stringify(item));
        else localStorage.removeItem(key);
        setItems(readSaved());
        return "";
      } catch {
        return tr(
          "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E.",
          "Check browser storage permissions and available space."
        );
      }
    }
    return { items, write };
  }
  function SaveDialog({ draft, onSave, onClose }) {
    const dialog = useRef(null);
    const old = draft.saved;
    const [kind, setKind] = useState(old?.kind || "draft");
    const [name, setName] = useState(old?.name || draft.spec.name);
    const [error, setError] = useState("");
    useEffect(() => {
      dialog.current.showModal();
    }, []);
    function save(update) {
      const item = {
        id: update ? old.id : rid(),
        version: rid(),
        name: name.trim(),
        kind,
        updated: Date.now(),
        server: draft.server,
        spec: clone(draft.spec)
      };
      const failure = onSave(item, update ? old : null);
      if (failure) setError(failure);
      else onClose();
    }
    return /* @__PURE__ */ React.createElement(
      "dialog",
      {
        className: "save-dialog",
        ref: dialog,
        onCancel: onClose,
        "aria-labelledby": "save-title"
      },
      /* @__PURE__ */ React.createElement(
        "form",
        {
          onSubmit: (e) => {
            e.preventDefault();
            save(old && kind === old.kind);
          }
        },
        /* @__PURE__ */ React.createElement("h2", { id: "save-title" }, tr("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438", "Save settings")),
        /* @__PURE__ */ React.createElement("div", { className: "kind-switch" }, [
          ["draft", tr("\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A", "Draft")],
          ["template", tr("\u0428\u0430\u0431\u043B\u043E\u043D", "Template")]
        ].map(([key, title]) => /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            key,
            "aria-pressed": kind === key,
            onClick: () => setKind(key)
          },
          title
        ))),
        /* @__PURE__ */ React.createElement("label", { className: "field" }, tr("\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435", "Saved name"), /* @__PURE__ */ React.createElement(
          "input",
          {
            required: true,
            autoFocus: true,
            maxLength: "128",
            value: name,
            onChange: (e) => setName(e.target.value)
          }
        )),
        /* @__PURE__ */ React.createElement("p", { className: "hint" }, tr(
          "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u043F\u0440\u043E\u0444\u0438\u043B\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438, \u0442\u0435\u043B\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u0438 \u0432\u0432\u0435\u0434\u0451\u043D\u043D\u044B\u0435 \u0441\u0435\u043A\u0440\u0435\u0442\u044B API. \u041F\u0430\u0440\u043E\u043B\u044C \u0440\u0430\u043D\u043D\u0435\u0440\u0430 \u0432 \u0437\u0430\u043F\u0438\u0441\u044C \u043D\u0435 \u0432\u0445\u043E\u0434\u0438\u0442.",
          "This browser profile will store the settings, including headers, request bodies and API credentials. The runner password is excluded."
        )),
        error && /* @__PURE__ */ React.createElement("p", { className: "error", role: "alert" }, error),
        /* @__PURE__ */ React.createElement("div", { className: "actions" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "textbtn", onClick: onClose }, tr("\u041E\u0442\u043C\u0435\u043D\u0430", "Cancel")), old && kind === old.kind && /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            disabled: !name.trim(),
            onClick: () => save(false)
          },
          tr("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u043E\u043F\u0438\u044E", "Save a copy")
        ), /* @__PURE__ */ React.createElement("button", { className: "primary", type: "submit", disabled: !name.trim() }, old && kind === old.kind ? tr("\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C", "Update") : tr("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C", "Save")))
      )
    );
  }
  function SavedList({ items, open, remove: remove2 }) {
    const [confirm, setConfirm] = useState("");
    const [error, setError] = useState("");
    if (!items.length)
      return /* @__PURE__ */ React.createElement("section", { className: "sheet empty" }, /* @__PURE__ */ React.createElement("h2", null, tr("\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A \u043F\u043E\u043A\u0430 \u043D\u0435\u0442", "No saved settings yet")), /* @__PURE__ */ React.createElement("p", null, tr(
        "\u0421\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u043F\u0440\u043E\u0433\u043E\u043D \u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C\xBB, \u0447\u0442\u043E\u0431\u044B \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A\u0443 \u0438\u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0435\u0433\u043E \u043A\u0430\u043A \u0448\u0430\u0431\u043B\u043E\u043D.",
        "Create a run and select Save to keep a draft or make a reusable template."
      )));
    return /* @__PURE__ */ React.createElement("section", { className: "sheet saved-list" }, error && /* @__PURE__ */ React.createElement("p", { className: "error", role: "alert" }, error), ["draft", "template"].map((kind) => {
      const group = items.filter((item) => item.kind === kind);
      if (!group.length) return null;
      return /* @__PURE__ */ React.createElement("section", { key: kind }, /* @__PURE__ */ React.createElement("h2", null, kind === "draft" ? tr("\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A\u0438", "Drafts") : tr("\u0428\u0430\u0431\u043B\u043E\u043D\u044B", "Templates")), group.map((item) => /* @__PURE__ */ React.createElement("div", { className: "saved-row", key: item.id }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, item.name), /* @__PURE__ */ React.createElement("small", null, item.spec.load.executor, " \xB7", " ", new Date(item.updated).toLocaleString(language, {
        dateStyle: "medium",
        timeStyle: "short"
      }))), /* @__PURE__ */ React.createElement("div", { className: "row" }, confirm === item.id ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", null, tr("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C?", "Delete this item?")), /* @__PURE__ */ React.createElement("button", { onClick: () => setConfirm("") }, tr("\u041E\u0442\u043C\u0435\u043D\u0430", "Cancel")), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "stop",
          onClick: () => {
            setError(remove2(item));
            setConfirm("");
          }
        },
        tr("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0435", "Confirm deletion")
      )) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("button", { onClick: () => open(item, kind === "template") }, kind === "draft" ? tr("\u041E\u0442\u043A\u0440\u044B\u0442\u044C", "Open") : tr("\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u043E\u043D", "Create run")), kind === "template" && /* @__PURE__ */ React.createElement("button", { onClick: () => open(item, false) }, tr("\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C", "Edit")), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "textbtn subtle",
          onClick: () => setConfirm(item.id)
        },
        tr("\u0423\u0434\u0430\u043B\u0438\u0442\u044C", "Delete")
      ))))));
    }));
  }

  // src/forms.jsx
  var { useState: useState2, useEffect: useEffect2 } = React;
  function Field({
    label,
    value,
    onChange,
    type = "text",
    options,
    placeholder,
    min,
    help,
    ...props
  }) {
    const common = {
      value: value ?? "",
      onChange: (e) => onChange(
        type === "number" ? e.target.value === "" ? "" : Number(e.target.value) : e.target.value
      ),
      ...props
    };
    return /* @__PURE__ */ React.createElement("label", { className: "field" }, /* @__PURE__ */ React.createElement("span", null, label), options ? /* @__PURE__ */ React.createElement("select", { ...common }, options.map((i) => {
      const [key, label2] = Array.isArray(i) ? i : [i, i];
      return /* @__PURE__ */ React.createElement("option", { value: key, key }, label2);
    })) : type === "textarea" ? /* @__PURE__ */ React.createElement(
      "textarea",
      {
        ...common,
        placeholder,
        rows: 4,
        spellCheck: "false"
      }
    ) : /* @__PURE__ */ React.createElement(
      "input",
      {
        type,
        ...common,
        placeholder,
        min,
        autoComplete: type === "password" ? "off" : void 0
      }
    ), " ", help && /* @__PURE__ */ React.createElement("small", null, help));
  }
  function Toggle({ value, onChange, children }) {
    return /* @__PURE__ */ React.createElement("label", { className: "toggle" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "checkbox",
        checked: !!value,
        onChange: (e) => onChange(e.target.checked)
      }
    ), children);
  }
  function Group({ title, children }) {
    return /* @__PURE__ */ React.createElement("section", { className: "group" }, /* @__PURE__ */ React.createElement("h3", null, title), children);
  }
  var replace = (a, i, v) => a.map((x, j) => j === i ? v : x);
  var remove = (a, i) => a.filter((_, j) => j !== i);
  var move = (a, i, d) => {
    const copy = a.slice();
    [copy[i], copy[i + d]] = [copy[i + d], copy[i]];
    return copy;
  };
  var secret = (k) => /secret|password|token|authorization|cookie|api[-_]?key/i.test(k);
  function Pairs({ title, rows, change, parts = false, hide = false }) {
    function edit(i, values) {
      change(replace(rows, i, { ...rows[i], ...values }));
    }
    const [error, setError] = useState2("");
    async function file(e, i) {
      const f = e.target.files[0];
      if (!f) return;
      try {
        if (f.size > 2 * 1024 * 1024)
          throw Error(
            tr(
              "\u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 \u0444\u0430\u0439\u043B\u0430 \u2014 2 \u041C\u0438\u0411",
              "The maximum file size is 2 MiB."
            )
          );
        const reader = new FileReader();
        reader.onload = () => edit(i, {
          value: reader.result.split(",")[1],
          filename: f.name,
          mime: f.type || "application/octet-stream"
        });
        reader.readAsDataURL(f);
        setError("");
      } catch (e2) {
        setError(e2.message);
      }
    }
    return /* @__PURE__ */ React.createElement("div", { className: "pairs" }, /* @__PURE__ */ React.createElement("div", { className: "linetitle" }, /* @__PURE__ */ React.createElement("strong", null, title), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "textbtn",
        onClick: () => change([...rows, row()])
      },
      tr("\uFF0B \u0421\u0442\u0440\u043E\u043A\u0430", "\uFF0B Row")
    )), rows.map((r, i) => /* @__PURE__ */ React.createElement("div", { className: "kv", key: i }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "checkbox",
        "aria-label": tr("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0441\u0442\u0440\u043E\u043A\u0443 ", "Enable row ") + (i + 1),
        checked: r.enabled,
        onChange: (e) => edit(i, { enabled: e.target.checked })
      }
    ), /* @__PURE__ */ React.createElement(
      "input",
      {
        "aria-label": title + tr(" \u2014 \u043A\u043B\u044E\u0447 ", " \u2014 key ") + (i + 1),
        placeholder: tr("\u041A\u043B\u044E\u0447", "Key"),
        value: r.key,
        onChange: (e) => edit(i, { key: e.target.value })
      }
    ), /* @__PURE__ */ React.createElement(
      "input",
      {
        "aria-label": title + tr(" \u2014 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 ", " \u2014 value ") + (i + 1),
        type: hide || secret(r.key) ? "password" : "text",
        autoComplete: "off",
        autoCapitalize: "none",
        spellCheck: false,
        placeholder: tr("\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435", "Value"),
        value: r.filename ? r.filename : r.value,
        readOnly: !!r.filename,
        onChange: (e) => edit(i, { value: e.target.value })
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "iconbtn",
        "aria-label": tr("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0441\u0442\u0440\u043E\u043A\u0443 ", "Remove row ") + (i + 1),
        onClick: () => change(remove(rows, i))
      },
      "\xD7"
    ), parts && /* @__PURE__ */ React.createElement("label", { className: "file" }, tr("\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435", "Attachment"), " ", /* @__PURE__ */ React.createElement("input", { type: "file", onChange: (e) => file(e, i) }), r.filename && /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => edit(i, { filename: "", value: "" }),
        type: "button"
      },
      tr("\u0421\u043D\u044F\u0442\u044C \u0444\u0430\u0439\u043B", "Remove file")
    )))), error && /* @__PURE__ */ React.createElement("p", { role: "alert" }, message(error)));
  }
  function MapEdit({ title, data, change }) {
    const [rows, set] = useState2(
      () => Object.entries(data).map(([k, v]) => row(k, v))
    );
    const update = (xs) => {
      set(xs);
      change(
        Object.fromEntries(
          xs.filter((p) => p.enabled && p.key).map((p) => [p.key, p.value])
        )
      );
    };
    return /* @__PURE__ */ React.createElement(Pairs, { title, rows, change: update });
  }
  var authRows = (rows) => rows.filter((h) => h.enabled && h.key.toLowerCase() === "authorization");
  function authInfo(s, spec) {
    const local2 = authRows(s.headers);
    const shared = authRows(spec.headers);
    const manual = local2[0] || shared[0];
    const mode = s.auth.mode;
    const setup = spec.setupAuth.enabled;
    if (local2.length > 1 || shared.length > 1)
      return {
        error: true,
        label: tr(
          "\u0414\u0432\u0430 Authorization \u0432 \u043E\u0434\u043D\u043E\u0439 \u0442\u0430\u0431\u043B\u0438\u0446\u0435. \u041E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043E\u0434\u043D\u0443 \u0430\u043A\u0442\u0438\u0432\u043D\u0443\u044E \u0441\u0442\u0440\u043E\u043A\u0443.",
          "Keep only one enabled Authorization row in each table."
        )
      };
    if (mode === "off")
      return { label: tr("\u041E\u0442\u043A\u043B\u044E\u0447\u0451\u043D \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0448\u0430\u0433\u0430", "Disabled for this step") };
    if (mode === "bearer")
      return {
        label: tr("Bearer \xB7 \u0442\u043E\u043A\u0435\u043D \u0432\u0440\u0443\u0447\u043D\u0443\u044E", "Bearer \xB7 manual token"),
        preview: "Bearer \u2022\u2022\u2022\u2022"
      };
    if (mode === "oauth" || mode === "none" && setup && !manual)
      return setup ? {
        label: tr("Bearer \xB7 \u0442\u043E\u043A\u0435\u043D \u0438\u0437 setup()", "Bearer \xB7 token from setup()"),
        preview: "Bearer {{setup.access_token}}"
      } : {
        error: true,
        label: tr(
          "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0435 \u0442\u043E\u043A\u0435\u043D\u0430 \u043D\u0430 \u0432\u043A\u043B\u0430\u0434\u043A\u0435 \xABOAuth \u0432 setup\xBB.",
          "Enable token retrieval in OAuth setup."
        )
      };
    if (manual) {
      if (!manual.value.trim())
        return {
          error: true,
          label: tr(
            "\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0438\u043B\u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043F\u0443\u0441\u0442\u0443\u044E \u0441\u0442\u0440\u043E\u043A\u0443 Authorization.",
            "Fill in or disable the empty Authorization row."
          )
        };
      const template = /^Bearer[ \t]+\{\{setup\.access_token\}\}$/i.test(
        manual.value.trim()
      );
      const prefix3 = /^(Bearer|Basic)\s+/i.exec(manual.value)?.[1];
      let label = local2.length ? tr("\u0418\u0437 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432 \u0448\u0430\u0433\u0430", "From step headers") : tr("\u0418\u0437 \u043E\u0431\u0449\u0438\u0445 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432", "From shared headers");
      if (template) label += tr(" \xB7 \u0442\u043E\u043A\u0435\u043D \u0438\u0437 setup()", " \xB7 token from setup()");
      else if (prefix3) label += " \xB7 " + prefix3;
      if (local2.length && shared.length)
        label += tr(" \xB7 \u043F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442 \u043D\u0430\u0434 \u043E\u0431\u0449\u0438\u043C", " \xB7 overrides shared header");
      if (mode === "basic")
        label += tr(" \xB7 \u043F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442 \u043D\u0430\u0434 Basic Auth", " \xB7 overrides Basic Auth");
      return {
        label,
        preview: template ? "Bearer {{setup.access_token}}" : (prefix3 ? prefix3 + " " : "") + "\u2022\u2022\u2022\u2022"
      };
    }
    if (mode === "basic") return { label: "Basic Auth", preview: "Basic \u2022\u2022\u2022\u2022" };
    return { label: tr("\u041D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F", "Omitted") };
  }
  var methods = [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "HEAD",
    "OPTIONS",
    "TRACE",
    "CONNECT"
  ];
  function MethodField({ value, onChange }) {
    const id = React.useId();
    const [open, setOpen] = useState2(false);
    const [active, setActive] = useState2(-1);
    const label = tr("\u041C\u0435\u0442\u043E\u0434", "Method");
    function select(method) {
      onChange(method);
      setOpen(false);
    }
    function keyDown(e) {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Enter" && open && active >= 0) {
        e.preventDefault();
        select(methods[active]);
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const direction = e.key === "ArrowDown" ? 1 : -1;
        const start = open ? active : methods.indexOf(value);
        setActive(
          start < 0 && direction < 0 ? methods.length - 1 : (start + direction + methods.length) % methods.length
        );
        setOpen(true);
      }
    }
    useEffect2(() => {
      if (open && active >= 0)
        document.getElementById(id + active)?.scrollIntoView({ block: "nearest" });
    }, [open, active, id]);
    return /* @__PURE__ */ React.createElement("div", { className: "field" }, /* @__PURE__ */ React.createElement("span", { id: id + "label" }, label), /* @__PURE__ */ React.createElement("div", { className: "method-input" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        role: "combobox",
        "aria-labelledby": id + "label",
        "aria-controls": id,
        "aria-expanded": open,
        "aria-activedescendant": open && active >= 0 ? id + active : void 0,
        autoComplete: "off",
        spellCheck: false,
        value,
        onClick: () => {
          setActive(methods.indexOf(value));
          setOpen(true);
        },
        onBlur: () => setOpen(false),
        onKeyDown: keyDown,
        onChange: (e) => {
          const method = e.target.value.toUpperCase();
          onChange(method);
          setActive(methods.indexOf(method));
        }
      }
    ), open && /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "method-list",
        role: "listbox",
        id,
        "aria-label": label
      },
      methods.map((method, index) => /* @__PURE__ */ React.createElement(
        "div",
        {
          role: "option",
          key: method,
          id: id + index,
          "aria-selected": value === method,
          className: index === active ? "highlight" : "",
          onMouseDown: (e) => e.preventDefault(),
          onClick: () => select(method)
        },
        method
      ))
    )));
  }
  function RequestFields({ s, update, oauth = false, spec }) {
    const patch = (obj) => update({ ...s, ...obj });
    const info = !oauth && authInfo(s, spec);
    const setMethod = (mode) => patch({ auth: { ...s.auth, mode } });
    function splitUrl(input = s.url) {
      if (!input.includes("?")) return;
      const [url, query] = input.split(/\?(.*)/s);
      patch({
        url,
        query: [
          ...Array.from(
            new URLSearchParams(query.split("#")[0]),
            ([k, v]) => row(k, v)
          ),
          ...s.query
        ]
      });
    }
    function pasteUrl(e) {
      const value = e.clipboardData.getData("text").trim();
      if (/^https?:\/\//i.test(value) && value.includes("?")) {
        e.preventDefault();
        splitUrl(value);
      }
    }
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "grid" }, /* @__PURE__ */ React.createElement(
      MethodField,
      {
        value: s.method,
        onChange: (method) => patch({ method })
      }
    ), oauth ? /* @__PURE__ */ React.createElement(
      Field,
      {
        label: "Token URL",
        onPaste: pasteUrl,
        value: s.url,
        onChange: (url) => patch({ url }),
        placeholder: "https://auth.example.test/token"
      }
    ) : /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0448\u0430\u0433\u0430", "Step name"),
        value: s.name,
        onChange: (name) => patch({ name })
      }
    )), !oauth && /* @__PURE__ */ React.createElement("div", { className: "grid" }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u0410\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u044B\u0439 URL", "Absolute URL"),
        onPaste: pasteUrl,
        value: s.url,
        onChange: (url) => patch({ url }),
        placeholder: "https://api.example.test/items"
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr(
          "\u041F\u0443\u0442\u044C \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u043E Base URL",
          "Path relative to Base URL"
        ),
        value: s.path,
        disabled: !!s.url,
        onChange: (path) => patch({ path }),
        placeholder: "/items/{{id}}"
      }
    )), s.url.includes("?") && /* @__PURE__ */ React.createElement("button", { className: "textbtn", onClick: () => splitUrl() }, tr(
      "\u0420\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C query \u0438\u0437 URL \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0443",
      "Move URL query parameters to the table"
    )), /* @__PURE__ */ React.createElement(
      Pairs,
      {
        title: tr("Query-\u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B", "Query parameters"),
        rows: s.query,
        change: (query) => patch({ query })
      }
    ), !oauth && /* @__PURE__ */ React.createElement("div", { className: "auth-fields" }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u0421\u043F\u043E\u0441\u043E\u0431 \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u0438", "Authentication method"),
        value: s.auth.mode,
        options: [
          [
            "none",
            tr("\u0410\u0432\u0442\u043E \xB7 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0438\u043B\u0438 OAuth", "Auto \xB7 header or OAuth")
          ],
          [
            "oauth",
            tr(
              "OAuth 2.0 \xB7 Bearer \u0438\u0437 setup",
              "OAuth 2.0 \xB7 Bearer from setup"
            )
          ],
          ["bearer", tr("Bearer \xB7 \u0432\u0440\u0443\u0447\u043D\u0443\u044E", "Bearer \xB7 manual")],
          ["basic", "Basic Auth"],
          ["client-id", "Client ID Enforcement"],
          ["off", tr("\u0411\u0435\u0437 Authorization", "Omit Authorization")]
        ],
        onChange: setMethod
      }
    ), s.auth.mode === "bearer" && /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("Bearer-\u0442\u043E\u043A\u0435\u043D", "Bearer token"),
        type: "password",
        placeholder: tr(
          "\u0422\u043E\u043A\u0435\u043D \u0438\u043B\u0438 Bearer <\u0442\u043E\u043A\u0435\u043D>",
          "Token or Bearer <token>"
        ),
        value: s.auth.token,
        onChange: (token) => patch({ auth: { ...s.auth, token } })
      }
    ), ["basic", "client-id"].includes(s.auth.mode) && /* @__PURE__ */ React.createElement("div", { className: "grid" }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C / client_id", "Username / client_id"),
        value: s.auth.user,
        onChange: (user) => patch({ auth: { ...s.auth, user } })
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u041F\u0430\u0440\u043E\u043B\u044C / client_secret", "Password / client_secret"),
        type: "password",
        value: s.auth.password,
        onChange: (password) => patch({ auth: { ...s.auth, password } })
      }
    )), /* @__PURE__ */ React.createElement("div", { className: "linetitle" }, /* @__PURE__ */ React.createElement("span", { className: info.error ? "error" : "hint", "data-auth-source": "" }, /* @__PURE__ */ React.createElement("b", null, "Authorization"), " \xB7 ", info.label), spec.setupAuth.enabled && s.auth.mode !== "oauth" && /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "textbtn",
        onClick: () => setMethod("oauth")
      },
      tr("\uFF0B Bearer \u0438\u0437 setup", "\uFF0B Bearer from setup")
    ))), /* @__PURE__ */ React.createElement(
      Pairs,
      {
        title: tr("\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438", "Headers"),
        rows: s.headers,
        change: (headers) => patch({ headers })
      }
    ), !oauth && authRows(s.headers).length > 0 && /* @__PURE__ */ React.createElement("small", null, ["off", "bearer", "oauth"].includes(s.auth.mode) ? tr(
      "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u043C Authorization \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C. \u0414\u043B\u044F \u0440\u0443\u0447\u043D\u043E\u0433\u043E \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0430 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \xAB\u0410\u0432\u0442\u043E\xBB.",
      "The selected method controls Authorization. Choose Auto to use the header row."
    ) : tr(
      "\u0414\u043B\u044F Bearer \u0443\u043A\u0430\u0436\u0438\u0442\u0435 \u043F\u043E\u043B\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \xABBearer <\u0442\u043E\u043A\u0435\u043D>\xBB \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \xABBearer \xB7 \u0432\u0440\u0443\u0447\u043D\u0443\u044E\xBB.",
      "Enter the complete Bearer <token> value or select Bearer \xB7 manual."
    )), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u0422\u0435\u043B\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430", "Request body"),
        options: [
          ["none", tr("\u0411\u0435\u0437 \u0442\u0435\u043B\u0430", "No body")],
          ["json", "JSON"],
          ["raw", "Raw text"],
          ["form", "x-www-form-urlencoded"],
          ["multipart", "multipart/form-data"]
        ],
        value: s.body.mode,
        onChange: (mode) => patch({ body: { ...s.body, mode } })
      }
    ), ["raw", "json"].includes(s.body.mode) && /* @__PURE__ */ React.createElement(
      Field,
      {
        label: s.body.mode === "json" ? tr("JSON-\u0442\u0435\u043B\u043E", "JSON body") : tr("\u0422\u0435\u043A\u0441\u0442 \u0442\u0435\u043B\u0430", "Body text"),
        type: "textarea",
        value: s.body.text,
        onChange: (text) => patch({ body: { ...s.body, text } })
      }
    ), ["form", "multipart"].includes(s.body.mode) && /* @__PURE__ */ React.createElement(
      Pairs,
      {
        title: tr("\u041F\u043E\u043B\u044F \u0442\u0435\u043B\u0430", "Body fields"),
        rows: s.body.rows,
        parts: s.body.mode === "multipart",
        change: (rows) => patch({ body: { ...s.body, rows } })
      }
    ), /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, tr("\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B HTTP-\u0437\u0430\u043F\u0440\u043E\u0441\u0430", "HTTP request settings")), /* @__PURE__ */ React.createElement("div", { className: "grid" }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u0422\u0430\u0439\u043C\u0430\u0443\u0442 \u0437\u0430\u043F\u0440\u043E\u0441\u0430", "Request timeout"),
        value: s.timeout,
        onChange: (timeout) => patch({ timeout })
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u041C\u0430\u043A\u0441. \u043F\u0435\u0440\u0435\u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0439", "Maximum redirects"),
        type: "number",
        min: "0",
        value: s.redirects,
        onChange: (redirects) => patch({ redirects })
      }
    )), /* @__PURE__ */ React.createElement(
      Toggle,
      {
        value: s.correlation,
        onChange: (correlation) => patch({ correlation })
      },
      tr(
        "\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 Correlation-Id \u043D\u0430 \u0437\u0430\u043F\u0440\u043E\u0441",
        "Unique Correlation-Id per request"
      )
    ), /* @__PURE__ */ React.createElement(
      MapEdit,
      {
        title: tr("\u0422\u0435\u0433\u0438 \u0448\u0430\u0433\u0430", "Step tags"),
        data: s.tags,
        change: (tags) => patch({ tags })
      }
    )));
  }
  function stageSeconds(s) {
    if (!/^(?:\d+(?:\.\d+)?(?:ns|us|µs|ms|s|m|h))+$/.test(s)) return NaN;
    const units = {
      ns: 1e-9,
      us: 1e-6,
      \u00B5s: 1e-6,
      ms: 1e-3,
      s: 1,
      m: 60,
      h: 3600
    };
    return Array.from(s.matchAll(/(\d+(?:\.\d+)?)(ns|us|µs|ms|s|m|h)/g)).reduce(
      (a, m) => a + Number(m[1]) * units[m[2]],
      0
    );
  }
  function RuntimeSettings({ spec, patch }) {
    const runtime = { ...runtimeDefaults, ...spec.runtime };
    const options = [
      [
        "webDashboard",
        "k6 Web Dashboard",
        tr(
          "\u0413\u0440\u0430\u0444\u0438\u043A\u0438 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u043F\u0440\u043E\u0433\u043E\u043D\u0430 \u0438 HTML-\u043E\u0442\u0447\u0451\u0442 \u043F\u043E\u0441\u043B\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F",
          "Live charts and an HTML report after the run"
        )
      ],
      [
        "noConnectionReuse",
        "--no-connection-reuse",
        tr(
          "\u041D\u043E\u0432\u043E\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E HTTP-\u0437\u0430\u043F\u0440\u043E\u0441\u0430",
          "Open a new connection for every HTTP request"
        )
      ],
      [
        "discardResponseBodies",
        "--discard-response-bodies",
        tr(
          "\u041F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u0442\u044C \u0442\u0435\u043B\u0430 \u043E\u0442\u0432\u0435\u0442\u043E\u0432, \u043A\u0440\u043E\u043C\u0435 OAuth \u0438 \u0448\u0430\u0433\u043E\u0432 \u0441 JSON-\u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430\u043C\u0438",
          "Discard response bodies except for OAuth and steps with JSON checks"
        )
      ],
      [
        "quiet",
        "--quiet (-q)",
        tr(
          "\u0421\u043A\u0440\u044B\u0442\u044C \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441\u0430 k6 \u0432 \u043A\u043E\u043D\u0441\u043E\u043B\u0438",
          "Hide k6 progress updates in the console"
        )
      ],
      [
        "insecureSkipTLSVerify",
        "--insecure-skip-tls-verify",
        tr(
          "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0432 HTTPS \u0443 \u0446\u0435\u043B\u0435\u0432\u043E\u0433\u043E API \u0438 OAuth",
          "Skip HTTPS certificate verification for target API and OAuth requests"
        )
      ]
    ];
    return /* @__PURE__ */ React.createElement(Group, { title: tr("\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0437\u0430\u043F\u0443\u0441\u043A\u0430 k6", "k6 runtime options") }, /* @__PURE__ */ React.createElement("div", { className: "runtime-options" }, options.map(([key, name, description]) => /* @__PURE__ */ React.createElement("label", { key }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", null, name), /* @__PURE__ */ React.createElement("small", null, description)), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "checkbox",
        role: "switch",
        "aria-label": name,
        checked: runtime[key],
        onChange: (e) => patch({ runtime: { ...runtime, [key]: e.target.checked } })
      }
    )))));
  }
  function Load({ spec, patch }) {
    const l = spec.load, ex = l.executor, change = (obj) => patch({ load: { ...l, ...obj } }), opts = profiles[ex];
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Group, { title: tr("\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C", "Executor") }, /* @__PURE__ */ React.createElement("div", { className: "executors" }, Object.keys(profiles).map((name, i) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: name,
        className: "executor " + (name === ex ? "chosen" : ""),
        "aria-pressed": name === ex,
        onClick: () => {
          if (name !== ex)
            patch({
              load: {
                ...makeLoad(name),
                env: l.env,
                tags: l.tags,
                startTime: l.startTime
              }
            });
        }
      },
      /* @__PURE__ */ React.createElement("span", null, name),
      /* @__PURE__ */ React.createElement("small", null, hints()[i])
    )))), /* @__PURE__ */ React.createElement(Group, { title: tr("\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438", "Load settings") }, ex === "externally-controlled" && /* @__PURE__ */ React.createElement("p", { className: "hint" }, tr(
      "duration = 0s \u2014 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u0434\u043E \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438.",
      "Set duration to 0s to run until stopped."
    )), /* @__PURE__ */ React.createElement("div", { className: "grid three" }, Object.entries(opts).filter(([k]) => k !== "stages").map(([k, v]) => /* @__PURE__ */ React.createElement(
      Field,
      {
        key: k,
        label: k,
        value: l[k],
        type: typeof v === "number" ? "number" : "text",
        min: "0",
        onChange: (x) => change({ [k]: x })
      }
    ))), l.stages && /* @__PURE__ */ React.createElement("div", { className: "pairs" }, /* @__PURE__ */ React.createElement("div", { className: "linetitle" }, /* @__PURE__ */ React.createElement("strong", null, tr("\u042D\u0442\u0430\u043F\u044B \xB7", "Stages \xB7"), " ", ex === "ramping-vus" ? "VU" : tr("\u0438\u0442\u0435\u0440\u0430\u0446\u0438\u0439 / ", "iterations / ") + l.timeUnit), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "textbtn",
        onClick: () => change({
          stages: [...l.stages, { duration: "10s", target: 1 }]
        })
      },
      tr("\uFF0B \u042D\u0442\u0430\u043F", "\uFF0B Stage")
    )), l.stages.map((s, i) => /* @__PURE__ */ React.createElement("div", { className: "row", key: i }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: "duration \xB7 " + (i + 1),
        value: s.duration,
        onChange: (duration) => change({ stages: replace(l.stages, i, { ...s, duration }) })
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: "target",
        type: "number",
        min: "0",
        value: s.target,
        onChange: (target) => change({ stages: replace(l.stages, i, { ...s, target }) })
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        "aria-label": tr("\u041F\u043E\u0434\u043D\u044F\u0442\u044C \u044D\u0442\u0430\u043F", "Move stage up"),
        disabled: !i,
        onClick: () => change({ stages: move(l.stages, i, -1) })
      },
      "\u2191"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        "aria-label": tr("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u0430\u043F", "Remove stage"),
        onClick: () => change({ stages: remove(l.stages, i) })
      },
      "\xD7"
    )))), l.stages && /* @__PURE__ */ React.createElement("p", { className: "hint" }, tr("\u0421\u0443\u043C\u043C\u0430 \u044D\u0442\u0430\u043F\u043E\u0432, \u0441:", "Total stage duration, s"), " ", Number.isFinite(
      l.stages.reduce((n, x) => n + stageSeconds(x.duration), 0)
    ) ? l.stages.reduce((n, x) => n + stageSeconds(x.duration), 0) : "\u2014"), /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, tr("\u041E\u0431\u0449\u0438\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u044F", "Scenario settings")), /* @__PURE__ */ React.createElement("div", { className: "grid three" }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u0418\u043C\u044F \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u044F k6", "k6 scenario name"),
        value: spec.scenarioKey,
        onChange: (scenarioKey) => patch({ scenarioKey })
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: "startTime",
        value: l.startTime,
        onChange: (startTime) => change({ startTime })
      }
    ), ex !== "externally-controlled" && /* @__PURE__ */ React.createElement(
      Field,
      {
        label: "gracefulStop",
        value: l.gracefulStop,
        onChange: (gracefulStop) => change({ gracefulStop })
      }
    )), /* @__PURE__ */ React.createElement(
      MapEdit,
      {
        title: tr("\u0422\u0435\u0433\u0438 \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u044F", "Scenario tags"),
        data: l.tags,
        change: (tags) => change({ tags })
      }
    ), /* @__PURE__ */ React.createElement(
      MapEdit,
      {
        title: tr("\u041F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 env", "Environment variables"),
        data: l.env,
        change: (env) => change({ env })
      }
    ))), /* @__PURE__ */ React.createElement(RuntimeSettings, { spec, patch }), /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, tr("\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 options.scenarios", "Preview options.scenarios")), /* @__PURE__ */ React.createElement("pre", null, JSON.stringify(
      {
        [spec.scenarioKey]: {
          ...l,
          env: Object.fromEntries(
            Object.keys(l.env).map((k) => [k, "\u2022\u2022\u2022\u2022"])
          )
        }
      },
      null,
      2
    ))));
  }
  function Requests({ spec, patch }) {
    const req = spec.requests;
    const change = (requests) => patch({ requests });
    const [index, select] = useState2(0);
    const i = Math.min(index, req.length - 1), s = req[i];
    const update = (x) => change(replace(req, i, x));
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Group, { title: tr("\u041E\u0431\u0449\u0438\u0435 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B", "Shared settings") }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: "Base URL",
        value: spec.baseURL,
        onChange: (baseURL) => patch({ baseURL }),
        placeholder: "https://api.example.test"
      }
    ), /* @__PURE__ */ React.createElement(
      MapEdit,
      {
        title: tr("\u041F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 {{\u0438\u043C\u044F}}", "Variables {{name}}"),
        data: spec.variables,
        change: (variables) => patch({ variables })
      }
    ), /* @__PURE__ */ React.createElement(
      Pairs,
      {
        title: tr("\u041E\u0431\u0449\u0438\u0435 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438", "Shared headers"),
        rows: spec.headers,
        change: (headers) => patch({ headers })
      }
    )), /* @__PURE__ */ React.createElement(Group, { title: tr("\u0428\u0430\u0433\u0438 \u043E\u0434\u043D\u043E\u0439 \u0438\u0442\u0435\u0440\u0430\u0446\u0438\u0438", "Steps per iteration") }, /* @__PURE__ */ React.createElement("div", { className: "stepbar" }, req.map((r, j) => /* @__PURE__ */ React.createElement(
      "button",
      {
        className: j === i ? "sel" : "",
        key: j,
        onClick: () => select(j)
      },
      j + 1,
      ". ",
      r.name,
      r.enabled ? "" : tr(" \xB7 \u0432\u044B\u043A\u043B.", " \xB7 off")
    )), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => {
          change([
            ...req,
            step(tr("\u0417\u0430\u043F\u0440\u043E\u0441 ", "Request ") + (req.length + 1))
          ]);
          select(req.length);
        }
      },
      tr("\uFF0B \u0417\u0430\u043F\u0440\u043E\u0441", "\uFF0B Request")
    )), /* @__PURE__ */ React.createElement("div", { className: "tools" }, /* @__PURE__ */ React.createElement(
      Toggle,
      {
        value: s.enabled,
        onChange: (enabled) => update({ ...s, enabled })
      },
      tr("\u0428\u0430\u0433 \u0432\u043A\u043B\u044E\u0447\u0451\u043D", "Step enabled")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: i === 0,
        onClick: () => {
          change(move(req, i, -1));
          select(i - 1);
        }
      },
      "\u2191"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: i === req.length - 1,
        onClick: () => {
          change(move(req, i, 1));
          select(i + 1);
        }
      },
      "\u2193"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => {
          change([
            ...req,
            { ...clone(s), name: s.name + tr(" (\u043A\u043E\u043F\u0438\u044F)", " (copy)") }
          ]);
          select(req.length);
        }
      },
      tr("\u041A\u043E\u043F\u0438\u044F", "Duplicate")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: req.length === 1,
        onClick: () => {
          change(remove(req, i));
          select(Math.max(0, i - 1));
        }
      },
      tr("\u0423\u0434\u0430\u043B\u0438\u0442\u044C", "Delete")
    )), /* @__PURE__ */ React.createElement(RequestFields, { key: i, s, update, spec }), /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, tr("\u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0437\u0430\u043F\u0440\u043E\u0441\u0430", "Request preview")), /* @__PURE__ */ React.createElement("pre", null, preview(s, spec)), /* @__PURE__ */ React.createElement("small", null, tr(
      "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E k6 \u0431\u0435\u0440\u0451\u0442 Host \u0438\u0437 URL. \u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0448\u0430\u0433\u0430 \u0438\u043C\u0435\u0435\u0442 \u043F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442 \u043D\u0430\u0434 \u043E\u0431\u0449\u0438\u043C. \u0412 HTTP/2 \u044D\u0442\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F \u043A\u0430\u043A :authority.",
      "k6 takes Host from the URL by default. The step header overrides the shared one. HTTP/2 sends this value as :authority."
    )))));
  }
  function preview(s, cfg) {
    const vars = { ...cfg.load.env, ...cfg.variables };
    const expand = (x) => String(x).replace(
      /\{\{([\w.-]+)\}\}/g,
      (m, k) => secret(k) ? "\u2022\u2022\u2022\u2022" : vars[k] ?? m
    );
    const u = expand(
      s.url || cfg.baseURL.replace(/\/$/, "") + "/" + s.path.replace(/^\//, "")
    );
    const q = s.query.filter((x) => x.enabled).map(
      (x) => encodeURIComponent(x.key) + "=" + encodeURIComponent(secret(x.key) ? "\u2022\u2022\u2022\u2022" : expand(x.value))
    ).join("&");
    const h = Object.fromEntries(
      [...cfg.headers, ...s.headers].filter((x) => x.enabled).map((x) => [
        x.key.toLowerCase(),
        secret(x.key) ? "\u2022\u2022\u2022\u2022" : expand(x.value)
      ])
    );
    const authority = u.match(/^https?:\/\/([^/?#@\s]+)(?=[/?#]|$)/i)?.[1];
    if (h.host != null || authority) h.Host = h.host ?? authority;
    delete h.host;
    delete h.authorization;
    const auth = authInfo(s, cfg);
    if (auth.preview) h.Authorization = auth.preview;
    return s.method + " " + u.split("?")[0] + (u.includes("?") ? tr("?[query \u0438\u0437 URL]", "?[URL query]") : "") + (q ? (u.includes("?") ? "&" : "?") + q : "") + "\n" + Object.entries(h).map(([k, v]) => k + ": " + v).join("\n") + tr("\n\u0422\u0435\u043B\u043E: ", "\nBody: ") + s.body.mode + (s.body.mode === "none" ? "" : tr(" \xB7 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0441\u043A\u0440\u044B\u0442\u044B", " \xB7 values hidden"));
  }
  function OAuth({ spec, patch }) {
    const a = spec.setupAuth;
    const change = (x) => patch({ setupAuth: { ...a, ...x } });
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
      Group,
      {
        title: tr(
          "\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F \u0434\u043E \u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438",
          "Authentication before the test"
        )
      },
      /* @__PURE__ */ React.createElement(Toggle, { value: a.enabled, onChange: (enabled) => change({ enabled }) }, tr(
        "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C OAuth-\u0442\u043E\u043A\u0435\u043D \u0432 setup()",
        "Get an OAuth token in setup()"
      )),
      /* @__PURE__ */ React.createElement("p", { className: "hint" }, tr(
        "\u041E\u0434\u0438\u043D \u0442\u043E\u043A\u0435\u043D \u043D\u0430 \u043F\u0440\u043E\u0433\u043E\u043D. \u0412 \u0440\u0435\u0436\u0438\u043C\u0435 \xAB\u0410\u0432\u0442\u043E\xBB \u0448\u0430\u0433\u0438 \u0431\u0435\u0437 \u0441\u0432\u043E\u0435\u0433\u043E \u0438\u043B\u0438 \u043E\u0431\u0449\u0435\u0433\u043E Authorization \u043F\u043E\u043B\u0443\u0447\u0430\u044E\u0442 Bearer \u0438\u0437 setup(). \u0414\u043B\u044F \u0440\u0430\u0437\u043D\u044B\u0445 API \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u043F\u043E\u0441\u043E\u0431 \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u0438 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0448\u0430\u0433\u0430.",
        "One token per run. Auto adds Bearer from setup() when neither step nor shared headers define Authorization. For multiple API origins, choose a method per step."
      ))
    ), a.enabled && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
      Group,
      {
        title: tr(
          "\u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u044F \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438",
          "Load request authorization"
        )
      },
      spec.requests.map((step2, i) => {
        if (!step2.enabled) return null;
        const info = authInfo(step2, spec);
        return /* @__PURE__ */ React.createElement("div", { className: "linetitle", key: i }, /* @__PURE__ */ React.createElement("span", { className: info.error ? "error" : "hint" }, /* @__PURE__ */ React.createElement("b", null, step2.name), " \xB7 ", info.label), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: "textbtn",
            onClick: () => {
              const mode = step2.auth.mode === "oauth" ? "none" : "oauth";
              patch({
                requests: replace(spec.requests, i, {
                  ...step2,
                  auth: { ...step2.auth, mode }
                })
              });
            }
          },
          step2.auth.mode === "oauth" ? tr("\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0430\u0432\u0442\u043E", "Use Auto") : tr("\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C OAuth", "Use OAuth")
        ));
      })
    ), /* @__PURE__ */ React.createElement(Group, { title: tr("\u0417\u0430\u043F\u0440\u043E\u0441 \u0442\u043E\u043A\u0435\u043D\u0430", "Token request") }, /* @__PURE__ */ React.createElement(
      RequestFields,
      {
        s: a.request,
        oauth: true,
        update: (request) => change({ request })
      }
    ), /* @__PURE__ */ React.createElement(Toggle, { value: a.basic, onChange: (basic) => change({ basic }) }, tr(
      "Basic Auth \u0434\u043B\u044F token endpoint",
      "Basic Auth for the token endpoint"
    )), a.basic && /* @__PURE__ */ React.createElement("div", { className: "grid" }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: "Client ID (Basic)",
        value: a.user,
        onChange: (user) => change({ user })
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: "Client secret (Basic)",
        type: "password",
        value: a.password,
        onChange: (password) => change({ password })
      }
    ))), /* @__PURE__ */ React.createElement(Group, { title: tr("\u041E\u0442\u0432\u0435\u0442 token endpoint", "Token response") }, /* @__PURE__ */ React.createElement("div", { className: "grid" }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u041F\u0443\u0442\u044C \u043A access token", "Access token path"),
        value: a.tokenPath,
        onChange: (tokenPath) => change({ tokenPath })
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr(
          "\u041E\u0436\u0438\u0434\u0430\u0435\u043C\u044B\u0439 HTTP-\u0441\u0442\u0430\u0442\u0443\u0441 \xB7 0 = \u043B\u044E\u0431\u043E\u0439 2xx",
          "Expected HTTP status \xB7 0 = any 2xx"
        ),
        type: "number",
        value: a.status,
        onChange: (status) => change({ status })
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u041F\u0443\u0442\u044C \u043A token_type", "Path to token_type"),
        value: a.tokenTypePath,
        onChange: (tokenTypePath) => change({ tokenTypePath }),
        placeholder: "$.token_type"
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u041F\u0443\u0442\u044C \u043A expires_in", "Path to expires_in"),
        value: a.expiresInPath,
        onChange: (expiresInPath) => change({ expiresInPath }),
        placeholder: "$.expires_in"
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: "setupTimeout",
        value: a.timeout,
        onChange: (timeout) => change({ timeout })
      }
    )))));
  }
  function Checks({ spec, patch }) {
    const cs = spec.checks, ts = spec.thresholds;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Group, { title: tr("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043E\u0442\u0432\u0435\u0442\u0430", "Response checks") }, cs.map((c, i) => {
      const set = (v) => patch({ checks: replace(cs, i, { ...c, ...v }) });
      return /* @__PURE__ */ React.createElement("div", { className: "rule", key: i }, /* @__PURE__ */ React.createElement("div", { className: "grid three" }, /* @__PURE__ */ React.createElement(
        Field,
        {
          label: tr("\u0428\u0430\u0433", "Step"),
          options: ["", ...spec.requests.map((r) => r.name)].map(
            (x) => [x, x || tr("\u0412\u0441\u0435 \u0448\u0430\u0433\u0438", "All steps")]
          ),
          value: c.step,
          onChange: (step2) => set({ step: step2 })
        }
      ), /* @__PURE__ */ React.createElement(
        Field,
        {
          label: tr("\u0427\u0442\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C", "Check"),
          options: ["status", "json"],
          value: c.field,
          onChange: (field) => set({ field })
        }
      ), c.field === "json" && /* @__PURE__ */ React.createElement(
        Field,
        {
          label: tr("\u041F\u0443\u0442\u044C JSON", "JSON path"),
          value: c.path,
          onChange: (path) => set({ path })
        }
      ), /* @__PURE__ */ React.createElement(
        Field,
        {
          label: tr("\u041E\u043F\u0435\u0440\u0430\u0442\u043E\u0440", "Operator"),
          options: ["==", "!=", "<", ">", "<=", ">="],
          value: c.op,
          onChange: (op) => set({ op })
        }
      ), /* @__PURE__ */ React.createElement(
        Field,
        {
          label: tr("\u041E\u0436\u0438\u0434\u0430\u0435\u043C\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435", "Expected value"),
          value: c.value,
          onChange: (value) => set({ value })
        }
      )), /* @__PURE__ */ React.createElement("button", { onClick: () => patch({ checks: remove(cs, i) }) }, tr("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443", "Delete check")));
    }), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => patch({
          checks: [
            ...cs,
            { step: "", field: "status", path: "", op: "==", value: "200" }
          ]
        })
      },
      tr("\uFF0B \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430", "\uFF0B Check")
    )), /* @__PURE__ */ React.createElement(Group, { title: tr("\u041F\u043E\u0440\u043E\u0433\u043E\u0432\u044B\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u044F", "Thresholds") }, ts.map((t, i) => {
      const set = (v) => patch({ thresholds: replace(ts, i, { ...t, ...v }) });
      return /* @__PURE__ */ React.createElement("div", { className: "rule", key: i }, /* @__PURE__ */ React.createElement("div", { className: "grid" }, /* @__PURE__ */ React.createElement(
        Field,
        {
          label: tr("\u041C\u0435\u0442\u0440\u0438\u043A\u0430", "Metric"),
          options: [
            "load_duration",
            "load_reqs",
            "load_failed",
            "checks",
            "iteration_duration",
            "dropped_iterations"
          ],
          value: t.metric,
          onChange: (metric) => set({ metric })
        }
      ), /* @__PURE__ */ React.createElement(
        Field,
        {
          label: tr("\u0423\u0441\u043B\u043E\u0432\u0438\u0435", "Condition"),
          value: t.expression,
          onChange: (expression) => set({ expression })
        }
      )), /* @__PURE__ */ React.createElement(
        MapEdit,
        {
          title: tr("\u0424\u0438\u043B\u044C\u0442\u0440 \u043F\u043E \u0442\u0435\u0433\u0430\u043C", "Filter by tags"),
          data: t.tags,
          change: (tags) => set({ tags })
        }
      ), /* @__PURE__ */ React.createElement(
        Toggle,
        {
          value: t.abortOnFail,
          onChange: (abortOnFail) => set({ abortOnFail })
        },
        tr("\u041F\u0440\u0435\u0440\u0432\u0430\u0442\u044C \u043F\u0440\u0438 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0438", "Abort on failure")
      ), /* @__PURE__ */ React.createElement("button", { onClick: () => patch({ thresholds: remove(ts, i) }) }, tr("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u043E\u0440\u043E\u0433", "Remove threshold")));
    }), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => patch({
          thresholds: [
            ...ts,
            {
              metric: "load_duration",
              expression: "p(95)<500",
              abortOnFail: false,
              tags: {}
            }
          ]
        })
      },
      tr("\uFF0B \u041F\u043E\u0440\u043E\u0433", "\uFF0B Threshold")
    )), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr(
          "\u0417\u0430\u043F\u0438\u0441\u0438 \u043F\u043E HTTP-\u0448\u0430\u0433\u0430\u043C \u0432 \u043A\u043E\u043D\u0441\u043E\u043B\u0438",
          "HTTP requests in the console"
        ),
        value: spec.logging,
        options: [
          ["off", tr("\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B", "Off")],
          ["failed", tr("\u0422\u043E\u043B\u044C\u043A\u043E \u043E\u0448\u0438\u0431\u043A\u0438", "Failures only")],
          ["all", tr("\u0412\u0441\u0435 \u0437\u0430\u043F\u0440\u043E\u0441\u044B", "All requests")],
          [
            "full",
            tr(
              "\u041F\u043E\u043B\u043D\u044B\u0439 HTTP \xB7 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u0438 \u0442\u0435\u043B\u0430",
              "Full HTTP \xB7 headers and bodies"
            )
          ]
        ],
        onChange: (logging) => patch({ logging })
      }
    ));
  }
  function Draft({
    draft,
    onDraft,
    servers,
    start,
    discard,
    save,
    pending,
    error
  }) {
    const [saving, setSaving] = useState2(false);
    const [savedVersion, setSavedVersion] = useState2("");
    useEffect2(() => {
      if (!savedVersion) return;
      const timeout = setTimeout(() => setSavedVersion(""), 3e3);
      return () => clearTimeout(timeout);
    }, [savedVersion]);
    const [tab, setTab] = useState2(0), spec = draft.spec, patch = (x) => onDraft({ ...draft, spec: { ...spec, ...x } });
    const list = Object.values(servers);
    const runner = servers[draft.server];
    const labels = [
      tr("\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430", "Load"),
      tr("HTTP-\u0437\u0430\u043F\u0440\u043E\u0441\u044B", "HTTP requests"),
      tr("OAuth \u0432 setup", "OAuth setup"),
      tr("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", "Checks")
    ];
    return /* @__PURE__ */ React.createElement("article", { className: "sheet" }, /* @__PURE__ */ React.createElement("div", { className: "sheethead" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "pip" }), " ", tr("\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A", "Draft")), /* @__PURE__ */ React.createElement("h2", null, spec.name || tr("\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0433\u043E\u043D", "New run"))), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setSaving(true), disabled: pending }, tr("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C", "Save")), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "primary",
        disabled: pending || !runner?.token || !runner?.snapshot?.ready || runner.status !== "online",
        onClick: start
      },
      pending ? tr("\u0417\u0430\u043F\u0443\u0441\u043A\u2026", "Starting\u2026") : tr("\u25B7 \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C", "\u25B7 Start")
    ))), saving && /* @__PURE__ */ React.createElement(
      SaveDialog,
      {
        draft,
        onSave: (item, previous) => {
          const error2 = save(item, previous);
          if (!error2) setSavedVersion(item.version);
          return error2;
        },
        onClose: () => setSaving(false)
      }
    ), savedVersion && /* @__PURE__ */ React.createElement("p", { className: "save-status", role: "status" }, tr(
      "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",
      "Settings saved on this device."
    )), /* @__PURE__ */ React.createElement("div", { className: "grid meta" }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0433\u043E\u043D\u0430", "Run name"),
        value: spec.name,
        onChange: (name) => patch({ name })
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u0421\u0435\u0440\u0432\u0435\u0440 \u0437\u0430\u043F\u0443\u0441\u043A\u0430", "Runner"),
        value: draft.server,
        options: [
          ["", tr("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 runner", "Select a runner")],
          ...draft.server && !runner ? [
            [
              draft.server,
              draft.server + tr(" \xB7 \u043D\u0443\u0436\u0435\u043D \u0432\u0445\u043E\u0434", " \xB7 sign in required")
            ]
          ] : [],
          ...list.map((s) => [
            s.url,
            s.url + (s.token ? "" : tr(" \xB7 \u043D\u0443\u0436\u0435\u043D \u0432\u0445\u043E\u0434", " \xB7 sign in required"))
          ])
        ],
        onChange: (server) => onDraft({ ...draft, server })
      }
    )), !runner?.token && /* @__PURE__ */ React.createElement("p", { className: "notice" }, tr(
      "\u0414\u043B\u044F \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 runner \u0432\u043E \u0432\u043A\u043B\u0430\u0434\u043A\u0435 \xAB\u0421\u0435\u0440\u0432\u0435\u0440\u044B\xBB.",
      "Connect a runner on the Servers tab to start this run."
    )), error && /* @__PURE__ */ React.createElement("p", { role: "alert", className: "error" }, message(error)), /* @__PURE__ */ React.createElement("nav", { className: "subtabs" }, labels.map((n, i) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: n,
        className: tab === i ? "active" : "",
        onClick: () => setTab(i)
      },
      n
    ))), spec.logging === "full" && tab !== 3 && /* @__PURE__ */ React.createElement(FullLogNotice, { runtime: spec.runtime }), [Load, Requests, OAuth, Checks].map(
      (C, i) => i === tab ? /* @__PURE__ */ React.createElement(C, { key: i, spec, patch }) : null
    ), spec.logging === "full" && tab === 3 && /* @__PURE__ */ React.createElement(FullLogNotice, { runtime: spec.runtime }), /* @__PURE__ */ React.createElement("div", { className: "actions" }, /* @__PURE__ */ React.createElement("button", { className: "textbtn subtle", onClick: discard }, tr("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A", "Discard draft"))));
  }
  function FullLogNotice({ runtime }) {
    return /* @__PURE__ */ React.createElement("p", { className: "notice", role: "status" }, /* @__PURE__ */ React.createElement("strong", null, tr("\u041F\u043E\u043B\u043D\u044B\u0439 HTTP \u0432\u043A\u043B\u044E\u0447\u0451\u043D. ", "Full HTTP logging is on. ")), runtime?.discardResponseBodies && tr(
      "\u0422\u0435\u043B\u0430 \u043E\u0442\u0432\u0435\u0442\u043E\u0432 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F OAuth \u0438 \u0448\u0430\u0433\u043E\u0432 \u0441 JSON-\u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430\u043C\u0438. ",
      "Only OAuth and steps with JSON checks retain response bodies. "
    ), tr(
      "\u0412 \u043A\u043E\u043D\u0441\u043E\u043B\u0438 \u0438 \u0441\u043A\u0430\u0447\u0430\u043D\u043D\u043E\u043C \u043B\u043E\u0433\u0435 \u0432\u0438\u0434\u043D\u044B \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u0438 \u0442\u0435\u043B\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u0438 \u043E\u0442\u0432\u0435\u0442\u043E\u0432, \u0432\u043A\u043B\u044E\u0447\u0430\u044F Authorization, cookies, \u043F\u0430\u0440\u043E\u043B\u0438 \u0438 \u0442\u043E\u043A\u0435\u043D\u044B OAuth. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0434\u043B\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u043F\u0440\u043E\u0433\u043E\u043D\u043E\u0432 \u2014 \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u044B\u0439 \u0432\u044B\u0432\u043E\u0434 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0432\u0430\u0435\u0442 \u0440\u0430\u0441\u0445\u043E\u0434 \u043F\u0430\u043C\u044F\u0442\u0438 \u0438 \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443.",
      "The console and downloaded log include request and response headers and bodies, including Authorization, cookies, passwords and OAuth tokens. Use short runs as detailed logging consumes memory and affects load."
    ));
  }

  // src/client-identity.js
  var STORAGE = storageKey("k6.client.v1");
  var SERVER_PREFIX = storageKey("k6.server.v1") + "|";
  var identity;
  function loadServers() {
    const runners = {};
    try {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(SERVER_PREFIX)) continue;
        const url = key.slice(SERVER_PREFIX.length);
        try {
          const pin = localStorage.getItem(key);
          if (address(url) === url && (pin === "" || /^[a-f0-9]{64}$/.test(pin)))
            runners[url] = pin;
        } catch {
        }
      }
    } catch {
    }
    return runners;
  }
  function migrateAddresses() {
    var _a;
    const legacy = storageKey("k6.addresses");
    try {
      const urls = JSON.parse(sessionStorage.getItem(legacy));
      if (!Array.isArray(urls)) return;
      for (const value of urls) {
        let url;
        try {
          url = address(value);
        } catch {
          continue;
        }
        if (localStorage.getItem(SERVER_PREFIX + url) === null)
          localStorage.setItem(SERVER_PREFIX + url, identity.runners[url] || "");
        (_a = identity.runners)[url] ?? (_a[url] = "");
      }
      sessionStorage.removeItem(legacy);
    } catch {
    }
  }
  function persist() {
    try {
      sessionStorage.setItem(STORAGE, JSON.stringify(identity));
    } catch {
    }
  }
  function lockTab(id) {
    return new Promise((resolve) => {
      navigator.locks.request("k6-client-tab:" + id, { ifAvailable: true }, (lock) => {
        resolve(Boolean(lock));
        if (lock) return new Promise(() => {
        });
      }).catch(() => resolve(false));
    });
  }
  async function initializeClientIdentity() {
    let saved;
    if (performance.getEntriesByType("navigation")[0]?.type === "reload" && navigator.locks) {
      try {
        saved = JSON.parse(sessionStorage.getItem(STORAGE));
      } catch {
      }
    }
    if (saved?.tab && saved.keys && await lockTab(saved.tab)) {
      identity = saved;
    } else {
      identity = { tab: crypto.randomUUID(), keys: {} };
      if (navigator.locks) await lockTab(identity.tab);
    }
    identity.runners = { ...loadServers(), ...identity.runners };
    migrateAddresses();
    persist();
  }
  var getAddresses = () => Object.keys(identity.runners);
  var clientCode = (url) => identity.keys[url];
  function rememberClient(url, code) {
    if (code) identity.keys[url] = code;
    else delete identity.keys[url];
    persist();
  }
  var knownIdentity = (url) => identity.runners[url];
  function saveServer(url, pin, moved) {
    for (const old of moved) delete identity.runners[old];
    identity.runners[url] = pin || "";
    persist();
    try {
      localStorage.setItem(SERVER_PREFIX + url, pin || "");
      for (const old of moved) localStorage.removeItem(SERVER_PREFIX + old);
      return true;
    } catch {
      return false;
    }
  }
  function removeServer(url) {
    delete identity.runners[url];
    persist();
    try {
      localStorage.removeItem(SERVER_PREFIX + url);
      return true;
    } catch {
      return false;
    }
  }

  // src/results.jsx
  var { useState: useState3, useEffect: useEffect3, useRef: useRef2 } = React;
  var ms = () => tr("\u043C\u0441", "ms");
  function number(value, precision = 0) {
    return Number(value).toLocaleString(language, {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision
    });
  }
  function time(value) {
    if (!Number.isFinite(value)) return "\u2014";
    const decimals = value > 0 && value < 1 ? 3 : 2;
    const unit = Math.pow(10, decimals);
    return number(Math.floor(value * unit) / unit, decimals);
  }
  function download(name, data, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([data], { type: type + ";charset=utf-8" })
    );
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 3e4);
  }
  var paths = {
    monitor: "M2 12h5l3-9 4 18 3-9h5",
    summary: "M4 3h16v18H4z M4 9h16 M4 15h16 M10 9v12",
    chart: "M3 3v17h18 M6 15l4-5 4 3 6-8",
    download: "M12 3v12 M6 9l6 6 6-6 M4 15v5h16v-5",
    expand: "M9 4H4v5 M15 4h5v5 M4 15v5h5 M15 20h5v-5",
    close: "M6 6l12 12 M18 6L6 18",
    check: "M5 12l4 4 10-10",
    wait: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2",
    text: "M4 6l6 6-6 6 M12 18h8",
    down: "M6 9l6 6 6-6"
  };
  function Icon({ name, size = 17 }) {
    return /* @__PURE__ */ React.createElement(
      "svg",
      {
        "aria-hidden": "true",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.85",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      /* @__PURE__ */ React.createElement("path", { d: paths[name] })
    );
  }
  function Mark({ children }) {
    return /* @__PURE__ */ React.createElement("span", { className: "passed" }, /* @__PURE__ */ React.createElement("i", null, /* @__PURE__ */ React.createElement(Icon, { name: "check", size: 13 })), children);
  }
  function Stats({ items }) {
    return /* @__PURE__ */ React.createElement("div", { className: "numbers" }, items.map(([name, value, unit, style]) => /* @__PURE__ */ React.createElement("div", { key: name }, /* @__PURE__ */ React.createElement("small", null, name), /* @__PURE__ */ React.createElement("strong", { className: style || "" }, value, unit && /* @__PURE__ */ React.createElement("em", null, " ", unit)))));
  }
  function Section({ title, extra, children }) {
    return /* @__PURE__ */ React.createElement("details", { className: "block", open: true }, /* @__PURE__ */ React.createElement("summary", null, /* @__PURE__ */ React.createElement(Icon, { name: "down", size: 16 }), /* @__PURE__ */ React.createElement("h3", null, title), /* @__PURE__ */ React.createElement("span", null, extra)), children);
  }
  function Grid({ columns, children, css = "" }) {
    return /* @__PURE__ */ React.createElement("div", { className: "grid-wrap", tabIndex: 0 }, /* @__PURE__ */ React.createElement("table", { className: css }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", null, columns.map((label) => /* @__PURE__ */ React.createElement("th", { key: label }, label)))), /* @__PURE__ */ React.createElement("tbody", null, children)));
  }
  var stats = ["avg", "min", "med", "p(90)", "p(95)", "p(99)"];
  function Trend({ m, names }) {
    const extra = Object.keys(m[names[0]]).filter(
      (key) => key.startsWith("p(") && !stats.includes(key)
    );
    const fields = [...stats, ...extra, "max"];
    const headings = fields.map((key) => key.replace(/[()]/g, ""));
    return /* @__PURE__ */ React.createElement(Grid, { css: "durations", columns: [tr("\u041C\u0435\u0442\u0440\u0438\u043A\u0430", "Metric"), ...headings] }, names.map((key) => /* @__PURE__ */ React.createElement("tr", { key }, /* @__PURE__ */ React.createElement("th", { scope: "row" }, key === "http_req_duration{expected_response:true}" ? /* @__PURE__ */ React.createElement("span", { className: "indent" }, "\u21B3 ", "{expected_response:true}") : key), fields.map((field) => /* @__PURE__ */ React.createElement("td", { key: field, title: String(m[key][field]) + " ms" }, time(m[key][field]))))));
  }
  function percent(value) {
    if (!Number.isFinite(value)) return "\u2014";
    if (value > 0 && value < 1e-4) return "< " + number(0.01, 2) + " %";
    return number(100 * value, 2) + " %";
  }
  function thresholdValue(metric, expression) {
    const field = expression.match(/^\s*([a-z]+(?:\([\d.]+\))?)/)?.[1];
    if (field === "rate" && "passes" in metric) return percent(metric.value);
    const value = metric[field];
    if (!Number.isFinite(value)) return "\u2014";
    if ("avg" in metric) return time(value) + " " + ms();
    return number(value, Number.isInteger(value) ? 0 : 2);
  }
  function Thresholds({ metrics }) {
    const thresholds = Object.entries(metrics).flatMap(
      ([name, metric]) => Object.entries(metric.thresholds || {}).map(([expression, failed]) => ({
        name,
        expression,
        failed,
        actual: thresholdValue(metric, expression)
      }))
    );
    if (!thresholds.length) return null;
    const passed = thresholds.filter((x) => !x.failed).length;
    const label = tr(
      "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E " + passed + " \u0438\u0437 " + thresholds.length,
      passed + " of " + thresholds.length + " passed"
    );
    return /* @__PURE__ */ React.createElement(
      Section,
      {
        title: tr("\u041F\u043E\u0440\u043E\u0433\u043E\u0432\u044B\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u044F", "Thresholds"),
        extra: passed === thresholds.length ? /* @__PURE__ */ React.createElement(Mark, null, label) : /* @__PURE__ */ React.createElement("b", { className: "bad" }, label)
      },
      /* @__PURE__ */ React.createElement(
        Grid,
        {
          css: "thresholds",
          columns: [
            tr("\u041C\u0435\u0442\u0440\u0438\u043A\u0430", "Metric"),
            tr("\u0423\u0441\u043B\u043E\u0432\u0438\u0435", "Threshold"),
            tr("\u0424\u0430\u043A\u0442", "Actual"),
            tr("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442", "Result")
          ]
        },
        thresholds.map((item) => /* @__PURE__ */ React.createElement("tr", { key: item.name + item.expression }, /* @__PURE__ */ React.createElement("th", { scope: "row" }, item.name), /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement("code", null, item.expression)), /* @__PURE__ */ React.createElement("td", null, item.actual), /* @__PURE__ */ React.createElement("td", null, item.failed ? /* @__PURE__ */ React.createElement("b", { className: "bad" }, tr("\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u043E", "Failed")) : /* @__PURE__ */ React.createElement(Mark, null, tr("\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E", "Passed")))))
      )
    );
  }
  function checksIn(group) {
    return [
      ...Object.values(group.checks || {}),
      ...Object.values(group.groups || {}).flatMap(checksIn)
    ];
  }
  function Checks2({ group }) {
    const all = checksIn(group);
    if (!all.length) return null;
    const passed = all.reduce((n, c) => n + c.passes, 0), failed = all.reduce((n, c) => n + c.fails, 0);
    const label = number(passed) + " " + tr("\u0438\u0437", "of") + " " + number(passed + failed);
    return /* @__PURE__ */ React.createElement(
      Section,
      {
        title: tr("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", "Checks"),
        extra: failed ? /* @__PURE__ */ React.createElement("b", { className: "bad" }, label) : /* @__PURE__ */ React.createElement(Mark, null, label)
      },
      /* @__PURE__ */ React.createElement(
        Grid,
        {
          columns: [
            tr("\u0423\u0441\u043B\u043E\u0432\u0438\u0435", "Condition"),
            tr("\u0423\u0441\u043F\u0435\u0448\u043D\u043E", "Passed"),
            tr("\u041E\u0448\u0438\u0431\u043A\u0438", "Failed"),
            tr("\u0414\u043E\u043B\u044F \u0443\u0441\u043F\u0435\u0448\u043D\u044B\u0445", "Success rate")
          ]
        },
        all.map((c) => /* @__PURE__ */ React.createElement("tr", { key: c.id }, /* @__PURE__ */ React.createElement("th", { scope: "row" }, c.path?.replace(/^::/, "") || c.name), /* @__PURE__ */ React.createElement("td", null, number(c.passes)), /* @__PURE__ */ React.createElement("td", { className: c.fails ? "bad" : "" }, number(c.fails)), /* @__PURE__ */ React.createElement("td", null, percent(c.passes / (c.passes + c.fails)))))
      )
    );
  }
  function Table({ data }) {
    const m = data.metrics;
    const entries = Object.entries(m).sort(([a], [b]) => a.localeCompare(b));
    const durations = entries.filter(([, v]) => "avg" in v).map(([k]) => k);
    const http = durations.filter((k) => k.startsWith("http_"));
    const order = [
      "http_req_duration",
      "http_req_duration{expected_response:true}",
      "http_req_waiting"
    ];
    const priority = (k) => order.includes(k) ? order.indexOf(k) : order.length;
    http.sort((a, b) => priority(a) - priority(b));
    const other = durations.filter((k) => !k.startsWith("http_"));
    const counters = entries.filter(([, v]) => "count" in v);
    const rates = entries.filter(([, v]) => "passes" in v);
    const gauges = entries.filter(([, v]) => "value" in v && !("passes" in v));
    const units = tr("\u0412\u0441\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0432 \u043C\u0441", "All values in ms");
    const metric = tr("\u041C\u0435\u0442\u0440\u0438\u043A\u0430", "Metric");
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
      Stats,
      {
        items: [
          [
            tr("HTTP-\u0437\u0430\u043F\u0440\u043E\u0441\u044B", "HTTP requests"),
            m.http_reqs ? number(m.http_reqs.count) : "\u2014"
          ],
          [
            tr("\u0417\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u0432 \u0441\u0435\u043A\u0443\u043D\u0434\u0443", "Requests per second"),
            m.http_reqs ? number(m.http_reqs.rate, 2) : "\u2014",
            "RPS"
          ],
          [
            tr("\u0412\u0440\u0435\u043C\u044F \u043E\u0442\u0432\u0435\u0442\u0430 \xB7 p95", "Response time \xB7 p95"),
            time(m.http_req_duration?.["p(95)"]),
            ms(),
            "accent"
          ],
          [
            tr("\u041E\u0448\u0438\u0431\u043A\u0438 HTTP", "HTTP failures"),
            percent(m.http_req_failed?.value),
            "",
            m.http_req_failed?.value > 0 ? "bad" : "good"
          ]
        ]
      }
    ), /* @__PURE__ */ React.createElement(Thresholds, { metrics: m }), http.length > 0 && /* @__PURE__ */ React.createElement(
      Section,
      {
        title: tr("\u0412\u0440\u0435\u043C\u044F HTTP-\u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432", "HTTP timings"),
        extra: units
      },
      /* @__PURE__ */ React.createElement(Trend, { m, names: http })
    ), /* @__PURE__ */ React.createElement(Checks2, { group: data.root_group }), other.length > 0 && /* @__PURE__ */ React.createElement(
      Section,
      {
        title: tr("\u0418\u0442\u0435\u0440\u0430\u0446\u0438\u0438 \u0438 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430", "Iterations and load"),
        extra: units
      },
      /* @__PURE__ */ React.createElement(Trend, { m, names: other })
    ), counters.length > 0 && /* @__PURE__ */ React.createElement(Section, { title: tr("\u0421\u0447\u0451\u0442\u0447\u0438\u043A\u0438 \u0438 \u0442\u0440\u0430\u0444\u0438\u043A", "Counters and transfer") }, /* @__PURE__ */ React.createElement(
      Grid,
      {
        columns: [
          metric,
          tr("\u0412\u0441\u0435\u0433\u043E", "Total"),
          tr("\u0412 \u0441\u0435\u043A\u0443\u043D\u0434\u0443", "Per second")
        ]
      },
      counters.map(([key, value]) => {
        const unit = key.startsWith("data_") ? tr(" \u0411", " B") : "";
        return /* @__PURE__ */ React.createElement("tr", { key }, /* @__PURE__ */ React.createElement("th", { scope: "row" }, key), /* @__PURE__ */ React.createElement("td", null, number(value.count), unit), /* @__PURE__ */ React.createElement("td", null, number(value.rate, 2), unit));
      })
    )), rates.length > 0 && /* @__PURE__ */ React.createElement(Section, { title: tr("\u0414\u043E\u043B\u0438 \u0441\u043E\u0431\u044B\u0442\u0438\u0439", "Rates") }, /* @__PURE__ */ React.createElement(
      Grid,
      {
        columns: [
          metric,
          tr("\u0421\u043E\u0431\u044B\u0442\u0438\u0439", "Events"),
          tr("\u0412\u0441\u0435\u0433\u043E", "Total"),
          tr("\u0414\u043E\u043B\u044F", "Rate")
        ]
      },
      rates.map(([key, value]) => /* @__PURE__ */ React.createElement("tr", { key }, /* @__PURE__ */ React.createElement("th", { scope: "row" }, key), /* @__PURE__ */ React.createElement("td", null, number(value.passes)), /* @__PURE__ */ React.createElement("td", null, number(value.passes + value.fails)), /* @__PURE__ */ React.createElement("td", null, percent(value.value))))
    )), gauges.length > 0 && /* @__PURE__ */ React.createElement(Section, { title: tr("\u0422\u0435\u043A\u0443\u0449\u0438\u0435 \u0438 \u043F\u0440\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F", "Gauges") }, /* @__PURE__ */ React.createElement(
      Grid,
      {
        columns: [
          metric,
          tr("\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435", "Last value"),
          "min",
          "max"
        ]
      },
      gauges.map(([key, value]) => /* @__PURE__ */ React.createElement("tr", { key }, /* @__PURE__ */ React.createElement("th", { scope: "row" }, key), ["value", "min", "max"].map((k) => /* @__PURE__ */ React.createElement("td", { key: k }, value[k] ?? "\u2014"))))
    )));
  }
  function Summary({ r, data, view, setView }) {
    const hasData = Object.keys(data.metrics).length > 0;
    const raw = !hasData || view === "raw" && !!data.raw;
    function save() {
      const { metrics, root_group } = data;
      download(
        "k6-" + r.id + "-summary." + (raw ? "txt" : "json"),
        raw ? data.raw : JSON.stringify({ metrics, root_group }, null, 2),
        raw ? "text/plain" : "application/json"
      );
    }
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "toolbar" }, /* @__PURE__ */ React.createElement("div", { className: "switch" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: !hasData,
        onClick: () => setView("table"),
        "aria-pressed": !raw
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "summary", size: 15 }),
      tr("\u0422\u0430\u0431\u043B\u0438\u0446\u0430", "Table")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: !data.raw,
        onClick: () => setView("raw"),
        "aria-pressed": !!raw
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "text", size: 16 }),
      tr("\u0422\u0435\u043A\u0441\u0442 k6", "k6 text")
    )), /* @__PURE__ */ React.createElement("button", { className: "save", onClick: save }, /* @__PURE__ */ React.createElement(Icon, { name: "download" }), /* @__PURE__ */ React.createElement("span", null, tr("\u0421\u043A\u0430\u0447\u0430\u0442\u044C", "Download")), raw ? "TXT" : "JSON")), raw ? /* @__PURE__ */ React.createElement("div", { className: "terminal" }, /* @__PURE__ */ React.createElement("pre", { tabIndex: 0 }, data.raw)) : /* @__PURE__ */ React.createElement(Table, { data }));
  }
  function Notice({ title, detail, icon = "wait" }) {
    return /* @__PURE__ */ React.createElement("div", { className: "waiting", role: "status" }, /* @__PURE__ */ React.createElement(Icon, { name: icon, size: 33 }), /* @__PURE__ */ React.createElement("h3", null, title), detail && /* @__PURE__ */ React.createElement("p", null, detail));
  }
  function ErrorBox({ message: message2, retry }) {
    return /* @__PURE__ */ React.createElement("div", { className: "notice", role: "alert" }, message2, " ", /* @__PURE__ */ React.createElement("button", { onClick: retry }, tr("\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C", "Retry")));
  }
  async function artifact(s, r, kind, signal) {
    let offset = 0;
    const parts = [];
    while (!signal.aborted) {
      const page = await call(
        s.url,
        s.token,
        "/runs/" + r.id + "/" + kind + "?afterSeq=" + offset,
        { signal }
      );
      const bytes = bytes64(page.payload);
      if (!bytes.length || page.next !== offset + bytes.length || page.next > page.size)
        throw Error(tr("\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u043E\u0442\u0447\u0451\u0442\u0430", "Invalid result chunk"));
      parts.push(bytes);
      offset = page.next;
      if (offset === page.size) {
        const value = await new Blob(parts).text();
        return kind === "summary" ? JSON.parse(value) : value;
      }
    }
  }
  function useArtifact(r, s, kind, enabled) {
    const [result, setResult] = useState3(null);
    const [error, setError] = useState3("");
    const [attempt, setAttempt] = useState3(0);
    useEffect3(() => {
      if (!enabled || result || s.status !== "online") return;
      const control = new AbortController();
      setError("");
      artifact(s, r, kind, control.signal).then((value) => {
        if (!control.signal.aborted) setResult(value);
      }).catch((e) => {
        if (!control.signal.aborted) setError(e.message);
      });
      return () => control.abort();
    }, [enabled, result, attempt, s.status, s.token, r.id, kind]);
    return { result, error, retry: () => setAttempt((n) => n + 1) };
  }
  function DashboardFrame({ r, s, report }) {
    const frame = useRef2(null);
    const [loaded, setLoaded] = useState3(false);
    const status = report ? "online" : s.status;
    const token = report ? "" : s.token;
    const [waiting, setWaiting] = useState3(true);
    const [error, setError] = useState3("");
    const [info, setInfo] = useState3(false);
    const [attempt, setAttempt] = useState3(0);
    useEffect3(() => {
      if (!loaded || status !== "online") return;
      const control = new AbortController();
      const channel = new MessageChannel();
      const port = channel.port1;
      let timer, offset = 0, started = false;
      setError("");
      setWaiting(true);
      function fail(reason) {
        clearTimeout(timer);
        control.abort();
        setError(reason);
      }
      function init(data) {
        frame.current.contentWindow.postMessage(data, "*", [channel.port2]);
        started = true;
      }
      port.onmessage = ({ data }) => {
        if (data === "error")
          fail(
            tr(
              "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C k6.",
              "Unable to display the k6 dashboard."
            )
          );
        if (data === "report") setInfo(true);
        if (data === "ready") setWaiting(false);
      };
      async function update() {
        try {
          const page = await call(
            s.url,
            s.token,
            "/runs/" + r.id + "/dashboard?afterSeq=" + offset,
            { signal: control.signal }
          );
          if (control.signal.aborted || page.generation !== r.dashboardGeneration)
            return;
          if (page.events.length) {
            if (!started) init({ assets: page.assets });
            port.postMessage(page.events);
            offset = page.next;
          }
          timer = setTimeout(
            update,
            page.events.length && offset < page.last ? 0 : 900
          );
        } catch (e) {
          if (!control.signal.aborted) fail(e.message);
        }
      }
      if (report) {
        init({ report });
        setWaiting(false);
      } else update();
      return () => {
        clearTimeout(timer);
        control.abort();
        port.close();
      };
    }, [loaded, report, r.id, r.dashboardGeneration, status, token, attempt]);
    function retry() {
      setLoaded(false);
      setError("");
      setInfo(false);
      setAttempt((n) => n + 1);
    }
    return /* @__PURE__ */ React.createElement(React.Fragment, null, info && /* @__PURE__ */ React.createElement("p", { className: "notice" }, tr(
      "HTML-\u043E\u0442\u0447\u0451\u0442 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435 \u043F\u043E\u0441\u043B\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043F\u0440\u043E\u0433\u043E\u043D\u0430.",
      "The HTML report will appear in this tab after the run."
    )), error && /* @__PURE__ */ React.createElement(ErrorBox, { message: error, retry }), waiting && !error && /* @__PURE__ */ React.createElement("p", { role: "status", className: "hint" }, tr("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u0430\u043D\u043D\u044B\u0445 k6\u2026", "Loading k6 data\u2026")), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "frameArea" + (report ? "" : " livepanel"),
        hidden: !!error
      },
      /* @__PURE__ */ React.createElement(
        "iframe",
        {
          key: attempt,
          ref: frame,
          title: "k6 Web Dashboard",
          sandbox: "allow-scripts",
          src: "./dashboard.html",
          onLoad: () => setLoaded(true)
        }
      )
    ));
  }
  function Dashboard({ r, s, report }) {
    const [big, setBig] = useState3(false);
    const ref = useRef2(null);
    const done = terminal(r.state);
    useEffect3(() => {
      if (!big) return;
      function onKey(e) {
        if (e.key === "Escape") setBig(false);
      }
      document.addEventListener("keydown", onKey);
      const old = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = old;
      };
    }, [big]);
    useEffect3(() => {
      function onFullscreen() {
        setBig(document.fullscreenElement === ref.current);
      }
      document.addEventListener("fullscreenchange", onFullscreen);
      return () => document.removeEventListener("fullscreenchange", onFullscreen);
    }, []);
    async function expand() {
      if (big) {
        if (document.fullscreenElement) await document.exitFullscreen();
        setBig(false);
      } else {
        setBig(true);
        try {
          await ref.current.requestFullscreen?.();
        } catch {
        }
      }
    }
    const brief = done && r.end - r.start < 4;
    const label = big ? tr("\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C", "Collapse") : tr("\u041D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D", "Full screen");
    return /* @__PURE__ */ React.createElement("div", { ref, className: "report" + (big ? " full" : "") }, /* @__PURE__ */ React.createElement("div", { className: "toolbar" }, /* @__PURE__ */ React.createElement("h3", null, done ? tr("HTML-\u043E\u0442\u0447\u0451\u0442 k6", "k6 HTML report") : tr("\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0430\u0437 \u0432 \u0441\u0435\u043A\u0443\u043D\u0434\u0443", "1 s sampling interval")), /* @__PURE__ */ React.createElement("div", { className: "buttons" }, /* @__PURE__ */ React.createElement("button", { onClick: expand, "aria-label": label }, /* @__PURE__ */ React.createElement(Icon, { name: big ? "close" : "expand" }), /* @__PURE__ */ React.createElement("span", null, label)), report.result && /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "save",
        onClick: () => download("k6-" + r.id + ".html", report.result, "text/html")
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "download" }),
      /* @__PURE__ */ React.createElement("span", null, tr("\u0421\u043A\u0430\u0447\u0430\u0442\u044C", "Download")),
      "HTML"
    ))), !done && s.status !== "online" ? /* @__PURE__ */ React.createElement(Notice, { title: tr("\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F", "Waiting for connection") }) : done && !r.hasReport ? /* @__PURE__ */ React.createElement(
      Notice,
      {
        icon: "chart",
        title: tr("k6 \u043D\u0435 \u0441\u0444\u043E\u0440\u043C\u0438\u0440\u043E\u0432\u0430\u043B HTML-\u043E\u0442\u0447\u0451\u0442", "No HTML report from k6"),
        detail: brief ? tr(
          "\u041F\u0440\u0438 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u0435 \u0441\u0431\u043E\u0440\u0430 1 \u0441 \u0434\u043B\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u043E\u0432 \u0442\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u043E\u0433\u043E\u043D \u0434\u043E\u043B\u044C\u0448\u0435 3 \u0441.",
          "With a 1 s interval, charts need a run longer than 3 s."
        ) : tr(
          "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0432\u044B\u0432\u043E\u0434 k6 \u0432\u043E \u0432\u043A\u043B\u0430\u0434\u043A\u0435 \xAB\u041C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\xBB.",
          "Check the k6 output in Monitoring."
        )
      }
    ) : done && report.error ? /* @__PURE__ */ React.createElement(ErrorBox, { message: report.error, retry: report.retry }) : done && !report.result ? /* @__PURE__ */ React.createElement(Notice, { title: tr("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043E\u0442\u0447\u0451\u0442\u0430\u2026", "Loading report\u2026") }) : /* @__PURE__ */ React.createElement(
      DashboardFrame,
      {
        key: done ? "report" : "feed-" + r.dashboardGeneration,
        r,
        s,
        report: report.result
      }
    ));
  }
  function ResultTabs({ r, s, children }) {
    const [tab, setTab] = useState3("monitor");
    const [view, setView] = useState3("table");
    const done = terminal(r.state);
    const summary = useArtifact(
      r,
      s,
      "summary",
      tab === "summary" && done && r.hasSummary
    );
    const report = useArtifact(
      r,
      s,
      "report",
      tab === "chart" && done && r.hasReport
    );
    const tabs = [
      ["monitor", tr("\u041C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433", "Monitoring")],
      ["summary", tr("\u0418\u0442\u043E\u0433\u0438 k6", "k6 results")]
    ];
    if (r.webDashboard !== false) tabs.push(["chart", "k6 Web Dashboard"]);
    function navigate(e) {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
      e.preventDefault();
      const current = tabs.findIndex((t) => t[0] === tab);
      let index = (current + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
      if (e.key === "Home") index = 0;
      if (e.key === "End") index = tabs.length - 1;
      setTab(tabs[index][0]);
      e.currentTarget.children[index].focus();
    }
    function showSummary() {
      if (!done)
        return /* @__PURE__ */ React.createElement(
          Notice,
          {
            title: tr(
              "\u0418\u0442\u043E\u0433\u0438 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F",
              "Results will appear after the run"
            ),
            detail: tr(
              "\u042D\u0442\u0430 \u0432\u043A\u043B\u0430\u0434\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438.",
              "This tab will update automatically."
            )
          }
        );
      if (!r.hasSummary)
        return /* @__PURE__ */ React.createElement(
          Notice,
          {
            title: tr("k6 \u043D\u0435 \u0441\u0444\u043E\u0440\u043C\u0438\u0440\u043E\u0432\u0430\u043B \u0441\u0432\u043E\u0434\u043A\u0443", "No summary from k6"),
            detail: tr(
              "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0432\u043E \u0432\u043A\u043B\u0430\u0434\u043A\u0435 \xAB\u041C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\xBB.",
              "See Monitoring for details."
            )
          }
        );
      if (summary.error)
        return /* @__PURE__ */ React.createElement(ErrorBox, { message: summary.error, retry: summary.retry });
      if (!summary.result)
        return /* @__PURE__ */ React.createElement(Notice, { title: tr("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043C\u0435\u0442\u0440\u0438\u043A\u2026", "Loading metrics\u2026") });
      return /* @__PURE__ */ React.createElement(Summary, { r, data: summary.result, view, setView });
    }
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
      "nav",
      {
        role: "tablist",
        className: "result-tabs",
        onKeyDown: navigate,
        "aria-label": tr("\u041F\u0440\u043E\u0433\u043E\u043D", "Run")
      },
      tabs.map(([id, label]) => /* @__PURE__ */ React.createElement(
        "button",
        {
          key: id,
          role: "tab",
          id: "tab-" + id,
          "aria-controls": "panel-" + id,
          "aria-selected": tab === id,
          tabIndex: tab === id ? 0 : -1,
          onClick: () => setTab(id)
        },
        /* @__PURE__ */ React.createElement(Icon, { name: id, size: 18 }),
        label
      ))
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        id: "panel-monitor",
        role: "tabpanel",
        "aria-labelledby": "tab-monitor",
        hidden: tab !== "monitor"
      },
      children
    ), tabs.slice(1).map(([id]) => /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "run-results",
        key: id,
        id: "panel-" + id,
        role: "tabpanel",
        "aria-labelledby": "tab-" + id,
        hidden: tab !== id
      },
      tab === id && (r.dashboardGeneration == null ? /* @__PURE__ */ React.createElement(
        Notice,
        {
          title: tr(
            "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 Runner \u0434\u043B\u044F \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432",
            "Update the runner to view results"
          )
        }
      ) : id === "summary" ? showSummary() : /* @__PURE__ */ React.createElement(Dashboard, { r, s, report }))
    )));
  }

  // src/live.jsx
  var { useState: useState4, useEffect: useEffect4, useRef: useRef3 } = React;
  function Metrics({ r }) {
    const labels = [
      ["vus", tr("\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0435 VU", "Active VUs"), ""],
      ["rps", tr("\u0417\u0430\u043F\u0440\u043E\u0441\u044B/\u0441", "Requests/s"), ""],
      ["failed", tr("\u041E\u0448\u0438\u0431\u043A\u0438", "Errors"), "%"],
      ["p95", "p95", tr(" \u043C\u0441", " ms")]
    ];
    const done = terminal(r.state), data = done ? r.total : r.metrics;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "linetitle" }, /* @__PURE__ */ React.createElement("h3", null, tr("\u041C\u0435\u0442\u0440\u0438\u043A\u0438 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438", "Load metrics")), /* @__PURE__ */ React.createElement("small", null, done ? tr("\u0418\u0442\u043E\u0433 \u043F\u0440\u043E\u0433\u043E\u043D\u0430", "Run summary") : r.webDashboard === false ? tr("\u0421 \u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0433\u043E\u043D\u0430", "Since the start of the run") : tr("\u0418\u043D\u0442\u0435\u0440\u0432\u0430\u043B 1 \u0441\u0435\u043A\u0443\u043D\u0434\u0430", "1-second interval"))), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "http-summary",
        "aria-label": tr("\u0421\u0447\u0451\u0442\u0447\u0438\u043A\u0438 HTTP", "HTTP counts")
      },
      ["total", "2xx", "4xx", "5xx"].map((key) => /* @__PURE__ */ React.createElement("div", { className: "http-count http-" + key, key }, /* @__PURE__ */ React.createElement("small", null, key === "total" ? tr("\u0412\u0441\u0435\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432", "Total requests") : key), /* @__PURE__ */ React.createElement("strong", null, r.httpCounts?.[key]?.toLocaleString(tr("ru-RU", "en-US")) ?? "\u2014")))
    ), r.httpCounts?.other > 0 && /* @__PURE__ */ React.createElement("small", null, tr(
      "\u0414\u0440\u0443\u0433\u0438\u0435 \u0441\u0442\u0430\u0442\u0443\u0441\u044B \u0438 \u0437\u0430\u043F\u0440\u043E\u0441\u044B \u0431\u0435\u0437 \u043E\u0442\u0432\u0435\u0442\u0430",
      "Other statuses and requests without a response"
    ), " ", "\xB7 ", r.httpCounts.other.toLocaleString(tr("ru-RU", "en-US"))), /* @__PURE__ */ React.createElement("div", { className: "metrics" }, labels.map(([k, label, unit]) => {
      const v = data?.[k], hist = r.history.map((x) => x[k]).filter(Number.isFinite), min = Math.min(...hist), max = Math.max(...hist);
      const coords = hist.map(
        (x, i) => [
          (i * 100 / Math.max(1, hist.length - 1)).toFixed(2),
          22 - (x - min) / (max - min || 1) * 20
        ].map(Number).join(",")
      ).join(" ");
      return /* @__PURE__ */ React.createElement("div", { className: "metric", key: k }, /* @__PURE__ */ React.createElement("small", null, label), /* @__PURE__ */ React.createElement("strong", null, Number.isFinite(v) ? (v * (k === "failed" ? 100 : 1)).toLocaleString(
        tr("ru-RU", "en-US"),
        {
          maximumFractionDigits: k === "vus" ? 0 : 2
        }
      ) : "\u2014", Number.isFinite(v) && /* @__PURE__ */ React.createElement("em", null, unit)), hist.length > 1 && /* @__PURE__ */ React.createElement(
        "svg",
        {
          viewBox: "0 0 100 24",
          preserveAspectRatio: "none",
          "aria-hidden": "true"
        },
        /* @__PURE__ */ React.createElement("polyline", { points: coords })
      ));
    })));
  }
  var logLevels = [
    "trace",
    "debug",
    "info",
    "warning",
    "error",
    "fatal",
    "panic"
  ];
  function stderrLevel(text) {
    if (/^(Request|Response): /.test(text)) return "info";
    let level;
    if (text.startsWith("{")) {
      try {
        level = JSON.parse(text).level;
      } catch {
        return "other";
      }
    } else {
      level = text.match(/^(?:time=(?:"[^"]*"|\S+)\s+)?level="?([a-z]+)/i)?.[1];
    }
    const name = String(level).toLowerCase();
    if (name === "warn") return "warning";
    return logLevels.includes(name) ? name : "other";
  }
  function Console({ r, s }) {
    const [filter, setFilter] = useState4("all"), [level, setLevel] = useState4("all"), [query, setQuery] = useState4(""), [follow, setFollow] = useState4(true), [page, setPage] = useState4(0), [tick, refresh] = useState4(0), [err, setError] = useState4(""), [note, setNote] = useState4("");
    const data = useRef3({
      seq: 0,
      parts: [],
      rows: [],
      partial: {},
      trailingCR: { stdout: false, stderr: false },
      decode: { stdout: new TextDecoder(), stderr: new TextDecoder() }
    }).current;
    const goal = useRef3(r.seq);
    goal.current = r.seq;
    const done = terminal(r.state), end = useRef3(null);
    const limit = 180;
    useEffect4(() => {
      const ctrl = new AbortController();
      let timer;
      async function read() {
        try {
          while (!ctrl.signal.aborted && data.seq < goal.current) {
            const body = await call(
              s.url,
              s.token,
              "/runs/" + r.id + "/output?afterSeq=" + data.seq + "&limit=32",
              { signal: ctrl.signal }
            );
            if (!body.chunks.length) break;
            for (const c of body.chunks) {
              if (c.seq <= data.seq) continue;
              if (c.seq !== data.seq + 1)
                throw Error(
                  tr(
                    "\u041F\u0440\u043E\u043F\u0443\u0441\u043A \u0432 \u043F\u043E\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u0438 \u0432\u044B\u0432\u043E\u0434\u0430",
                    "Gap in the output sequence"
                  )
                );
              const bytes = bytes64(c.payload);
              data.parts.push({ stream: c.stream, bytes });
              data.seq = c.seq;
              let str = data.decode[c.stream].decode(bytes, { stream: true });
              if (r.logging === "full" && c.stream === "stderr") {
                if (c.continued) {
                  const row2 = data.rows[data.rows.length - 1];
                  row2.text += str;
                  if (row2.level === "other") row2.level = stderrLevel(row2.text);
                } else
                  data.rows.push({
                    stream: c.stream,
                    text: str,
                    level: stderrLevel(str)
                  });
                continue;
              }
              if (data.trailingCR[c.stream] && str.startsWith("\n"))
                str = str.slice(1);
              if (str.length) data.trailingCR[c.stream] = str.endsWith("\r");
              const lines = str.split(/\r\n|\n|\r/);
              let last = data.partial[c.stream];
              for (let i = 0; i < lines.length; i++) {
                if (!last && lines[i]) {
                  last = { stream: c.stream, text: "" };
                  data.rows.push(last);
                }
                if (last) {
                  last.text += lines[i];
                  if (c.stream === "stderr") last.level = stderrLevel(last.text);
                }
                if (i < lines.length - 1) {
                  if (!last) data.rows.push({ stream: c.stream, text: "" });
                  last = null;
                }
              }
              data.partial[c.stream] = last;
            }
            refresh((x) => x + 1);
            setError("");
          }
          if (!ctrl.signal.aborted) timer = setTimeout(read, 300);
        } catch (e) {
          if (!ctrl.signal.aborted) {
            setError(e.message);
            timer = setTimeout(read, 1500);
          }
        }
      }
      if (s.status === "online") read();
      return () => {
        ctrl.abort();
        clearTimeout(timer);
      };
    }, [r.id, s.token, s.status]);
    const rows = React.useMemo(() => {
      if (!query && filter === "all" && level === "all") return data.rows;
      const needle = query.toLowerCase();
      return data.rows.filter(
        (x) => (filter === "all" || filter === x.stream) && (x.stream === "stdout" || level === "all" || (x.level ?? "other") === level) && (!needle || x.text.toLowerCase().includes(needle))
      );
    }, [data, tick, filter, level, query]);
    const pages = Math.max(1, Math.ceil(rows.length / limit));
    const view = follow ? pages - 1 : Math.min(page, pages - 1);
    useEffect4(() => {
      if (follow && end.current) end.current.scrollTop = end.current.scrollHeight;
    }, [tick, filter, level, query, follow, view]);
    const loaded = data.seq >= r.seq;
    function combinedText() {
      const decoders = { stdout: new TextDecoder(), stderr: new TextDecoder() };
      const parts = data.parts.map(
        (x) => decoders[x.stream].decode(x.bytes, { stream: true })
      );
      parts.push(decoders.stdout.decode(), decoders.stderr.decode());
      return parts;
    }
    function download2() {
      const b = new Blob(
        filter === "all" ? combinedText() : data.parts.filter((x) => x.stream === filter).map((x) => x.bytes),
        { type: "text/plain;charset=utf-8" }
      ), url = URL.createObjectURL(b), a = document.createElement("a");
      a.href = url;
      a.download = "k6-" + r.id + "-" + filter + ".log";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2e3);
    }
    async function copy() {
      try {
        await navigator.clipboard.writeText(combinedText().join(""));
        setNote(tr("\u0412\u044B\u0432\u043E\u0434 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D", "Output copied"));
      } catch {
        setNote(
          tr(
            "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435.",
            "Copying is unavailable in this browser. Download the output instead."
          )
        );
      }
    }
    return /* @__PURE__ */ React.createElement("section", { className: "terminal" }, /* @__PURE__ */ React.createElement("div", { className: "termhead" }, /* @__PURE__ */ React.createElement("strong", null, /* @__PURE__ */ React.createElement("span", null, "\u203A_"), " ", tr("\u041A\u043E\u043D\u0441\u043E\u043B\u044C k6", "k6 console"), r.logging === "full" && tr(" \xB7 \u041F\u043E\u043B\u043D\u044B\u0439 HTTP", " \xB7 Full HTTP")), /* @__PURE__ */ React.createElement("small", null, data.seq, " / ", Math.max(data.seq, r.seq), " ", tr("\u0444\u0440\u0430\u0433\u043C.", "chunks"))), /* @__PURE__ */ React.createElement("div", { className: "termtools" }, /* @__PURE__ */ React.createElement(
      "select",
      {
        "aria-label": tr("\u041F\u043E\u0442\u043E\u043A \u0432\u044B\u0432\u043E\u0434\u0430", "Output stream"),
        value: filter,
        onChange: (e) => {
          setFilter(e.target.value);
          setPage(0);
        }
      },
      /* @__PURE__ */ React.createElement("option", { value: "all" }, "stdout + stderr"),
      /* @__PURE__ */ React.createElement("option", null, "stdout"),
      /* @__PURE__ */ React.createElement("option", { value: "stderr" }, r.logging === "full" ? "stderr \xB7 HTTP" : "stderr")
    ), /* @__PURE__ */ React.createElement(
      "select",
      {
        "aria-label": tr("\u0423\u0440\u043E\u0432\u0435\u043D\u044C stderr", "stderr level"),
        title: tr("\u0424\u0438\u043B\u044C\u0442\u0440 \u0443\u0440\u043E\u0432\u043D\u044F \u0434\u043B\u044F stderr", "Filter stderr by level"),
        disabled: filter === "stdout",
        value: filter === "stdout" ? "all" : level,
        onChange: (e) => {
          setLevel(e.target.value);
          setPage(0);
        }
      },
      /* @__PURE__ */ React.createElement("option", { value: "all" }, tr("\u0412\u0441\u0435 \u0443\u0440\u043E\u0432\u043D\u0438", "All levels")),
      logLevels.map((name) => /* @__PURE__ */ React.createElement("option", { key: name, value: name }, name.toUpperCase())),
      /* @__PURE__ */ React.createElement("option", { value: "other" }, tr("\u0411\u0435\u0437 \u0443\u0440\u043E\u0432\u043D\u044F", "Unclassified"))
    ), /* @__PURE__ */ React.createElement(
      "input",
      {
        placeholder: r.logging === "full" ? tr(
          "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0442\u0435\u043A\u0441\u0442\u0443 \u0438\u043B\u0438 request_id",
          "Search text or request_id"
        ) : tr(
          "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0442\u0435\u043A\u0441\u0442\u0443 \u0438\u043B\u0438 Correlation-Id",
          "Search text or Correlation-Id"
        ),
        "aria-label": tr("\u041F\u043E\u0438\u0441\u043A \u0432\u044B\u0432\u043E\u0434\u0430", "Search output"),
        value: query,
        onChange: (e) => setQuery(e.target.value)
      }
    ), /* @__PURE__ */ React.createElement(
      Toggle,
      {
        value: follow,
        onChange: (x) => {
          setPage(view);
          setFollow(x);
        }
      },
      tr("\u0410\u0432\u0442\u043E\u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043A\u0430", "Auto-scroll")
    )), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "lines",
        ref: end,
        tabIndex: 0,
        "aria-label": tr("\u0412\u044B\u0432\u043E\u0434 k6", "k6 output")
      },
      rows.slice(view * limit, (view + 1) * limit).map((x, i) => /* @__PURE__ */ React.createElement("div", { className: "log " + x.stream, "data-level": x.level, key: i }, /* @__PURE__ */ React.createElement("span", null, x.stream), /* @__PURE__ */ React.createElement(
        "code",
        {
          className: x.text.length > 32768 ? "large-record" : void 0
        },
        x.text || " "
      ))),
      !rows.length && /* @__PURE__ */ React.createElement("p", null, data.seq ? tr("\u0421\u0442\u0440\u043E\u043A\u0438 \u043F\u043E \u0444\u0438\u043B\u044C\u0442\u0440\u0443 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442", "No lines match the filter") : tr("\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u0432\u044B\u0432\u043E\u0434\u0430 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0430\u2026", "Waiting for process output\u2026"))
    ), /* @__PURE__ */ React.createElement("div", { className: "termfoot" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: view === 0,
        onClick: () => {
          setFollow(false);
          setPage(view - 1);
        }
      },
      "\u2190"
    ), /* @__PURE__ */ React.createElement("small", null, view + 1, " / ", pages), /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: view >= pages - 1,
        onClick: () => {
          setFollow(false);
          setPage(view + 1);
        }
      },
      "\u2192"
    ), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("button", { disabled: !loaded || !data.seq, onClick: copy }, tr("\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0441\u0451", "Copy all")), /* @__PURE__ */ React.createElement("button", { disabled: !loaded || !data.seq, onClick: download2 }, tr("\u0421\u043A\u0430\u0447\u0430\u0442\u044C", "Download"), " ", filter === "all" ? tr("\u0432\u044B\u0432\u043E\u0434", "output") : filter)), (err || note) && /* @__PURE__ */ React.createElement("p", { className: "termnote" }, message(err || note)));
  }
  function Live({ r, s, onRemove, onDuplicate }) {
    const [config, setConfig] = useState4(null);
    const [v, setTarget] = useState4(r.vus), [m, setMaximum] = useState4(r.maxVUs), [busy, setBusy] = useState4(""), [err, setError] = useState4(""), [rem, setRemoveConfirm] = useState4(false), [now, time2] = useState4(Date.now());
    useEffect4(() => {
      setTarget(r.vus);
      setMaximum(r.maxVUs);
    }, [r.revision]);
    useEffect4(() => {
      const t = setInterval(() => time2(Date.now()), 1e3);
      return () => clearInterval(t);
    }, []);
    const done = terminal(r.state), online = s.status === "online";
    const elapsed = Math.max(0, Math.floor((r.end || now / 1e3) - r.start));
    async function duplicate() {
      setBusy("copy");
      setError("");
      try {
        const spec = await call(s.url, s.token, "/runs/" + r.id + "/copy");
        onDuplicate(spec);
      } catch (e) {
        setError(e.message);
      } finally {
        setBusy("");
      }
    }
    async function action(kind, payload2) {
      setBusy(kind);
      setError("");
      try {
        const path = "/runs/" + r.id + (kind === "remove" ? "" : kind === "stop" ? "/stop" : "/control");
        await call(s.url, s.token, path, {
          method: kind === "remove" ? "DELETE" : kind === "stop" ? "POST" : "PATCH",
          body: payload2 ? { revision: r.revision, ...payload2 } : void 0,
          key: rid()
        });
        if (kind === "remove") onRemove();
      } catch (e) {
        setError(e.message);
      } finally {
        setBusy("");
      }
    }
    return /* @__PURE__ */ React.createElement("article", { className: "sheet" }, /* @__PURE__ */ React.createElement("div", { className: "sheethead" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "pip " + r.state }), states()[r.state]), /* @__PURE__ */ React.createElement("h2", null, r.name)), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("button", { onClick: duplicate, disabled: !!busy || !online }, busy === "copy" ? tr("\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435\u2026", "Copying\u2026") : tr("\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043F\u0438\u044E", "Duplicate run")), !done && /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "stop",
        disabled: !online || busy === "stop" || r.state === "stopping",
        onClick: () => action("stop")
      },
      tr("\u25A0 \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C", "\u25A0 Stop")
    ))), /* @__PURE__ */ React.createElement("div", { className: "runinfo" }, /* @__PURE__ */ React.createElement("span", null, s.url), /* @__PURE__ */ React.createElement("code", null, r.id.slice(0, 8)), /* @__PURE__ */ React.createElement("span", null, r.executor), /* @__PURE__ */ React.createElement("b", null, Math.floor(elapsed / 60), ":", String(elapsed % 60).padStart(2, "0")), r.code != null && /* @__PURE__ */ React.createElement("span", null, tr("\u041A\u043E\u0434 \u0432\u044B\u0445\u043E\u0434\u0430", "Exit code"), " ", r.code)), !online && /* @__PURE__ */ React.createElement("p", { className: "notice" }, tr(
      "\u0421\u0432\u044F\u0437\u044C \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u0430. \u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435",
      "Connection lost. Last update"
    ), " ", new Date(s.at).toLocaleTimeString(), "."), r.reason && /* @__PURE__ */ React.createElement("p", { className: "notice" }, message(r.reason)), r.executor === "externally-controlled" && !done && /* @__PURE__ */ React.createElement("div", { className: "control" }, /* @__PURE__ */ React.createElement("div", { className: "linetitle" }, /* @__PURE__ */ React.createElement("h3", null, tr("\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 VU", "VU control")), /* @__PURE__ */ React.createElement("small", null, tr("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u043E", "Confirmed"), " ", r.vus, " / ", r.maxVUs)), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u0426\u0435\u043B\u044C VU", "Target VUs"),
        type: "number",
        min: "0",
        value: v,
        onChange: setTarget
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u041C\u0430\u043A\u0441. VU", "Max VUs"),
        type: "number",
        min: r.initialMax,
        value: m,
        onChange: setMaximum
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: !!busy || !online || !["running", "paused"].includes(r.state),
        onClick: () => action("scale", { vus: v, maxVUs: m })
      },
      tr("\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C", "Apply")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: !!busy || !online || !["running", "paused"].includes(r.state),
        onClick: () => action("pause", { paused: !r.paused })
      },
      busy === "pause" ? tr("\u0417\u0430\u043F\u0440\u043E\u0448\u0435\u043D\u043E\u2026", "Pending\u2026") : r.paused ? tr("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C", "Resume") : tr("\u041F\u0430\u0443\u0437\u0430", "Pause")
    ))), r.incomplete && /* @__PURE__ */ React.createElement("p", { className: "error", role: "alert" }, tr(
      "\u0412\u044B\u0432\u043E\u0434 \u043D\u0435\u043F\u043E\u043B\u043E\u043D: runner \u0438\u0441\u0447\u0435\u0440\u043F\u0430\u043B \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0443\u044E \u043F\u0430\u043C\u044F\u0442\u044C.",
      "Output is incomplete. The runner ran out of memory."
    )), err && /* @__PURE__ */ React.createElement("p", { className: "error", role: "alert" }, message(err)), /* @__PURE__ */ React.createElement(ResultTabs, { r, s }, /* @__PURE__ */ React.createElement(Metrics, { r }), /* @__PURE__ */ React.createElement(Console, { r, s })), /* @__PURE__ */ React.createElement(
      "details",
      {
        onToggle: async (e) => {
          if (e.currentTarget.open && !config)
            try {
              setConfig(
                await call(s.url, s.token, "/runs/" + r.id + "/config")
              );
            } catch (ex) {
              setError(ex.message);
            }
        }
      },
      /* @__PURE__ */ React.createElement("summary", null, tr("\u041A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u044F \u043D\u0430 \u043C\u043E\u043C\u0435\u043D\u0442 \u0441\u0442\u0430\u0440\u0442\u0430", "Initial configuration")),
      config && /* @__PURE__ */ React.createElement("pre", null, JSON.stringify(config, null, 2))
    ), done && /* @__PURE__ */ React.createElement("div", { className: "actions" }, rem ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", null, tr(
      "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u044B\u0432\u043E\u0434 \u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0438\u0437 RAM?",
      "Delete output and results from memory?"
    )), /* @__PURE__ */ React.createElement("button", { onClick: () => setRemoveConfirm(false) }, tr("\u041E\u0442\u043C\u0435\u043D\u0430", "Cancel")), /* @__PURE__ */ React.createElement(
      "button",
      {
        disabled: !!busy || !online,
        onClick: () => action("remove")
      },
      tr("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0435", "Confirm deletion")
    )) : /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "textbtn subtle",
        onClick: () => setRemoveConfirm(true)
      },
      tr("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442", "Delete result")
    )));
  }

  // src/app.jsx
  var { useEffect: useEffect5, useRef: useRef4, useState: useState5 } = React;
  var blank = (url) => ({
    url,
    status: "locked",
    token: null,
    snapshot: null,
    at: 0
  });
  function Servers({ servers, connect, logout, forget }) {
    const [url, setUrl] = useState5(""), [password, setPassword] = useState5(""), [recovery, setRecovery] = useState5(""), [codeFor, setCodeFor] = useState5(""), [previous, setPrevious] = useState5(""), [changed, setChanged] = useState5(null), [copied, setCopied] = useState5(""), [error, setError] = useState5(""), [pending, setPending] = useState5(false);
    const addressInput = useRef4(null);
    const items = Object.values(servers);
    async function submit(e) {
      e.preventDefault();
      setPending(true);
      setError("");
      try {
        await connect(address(url), password, recovery.trim(), previous, changed);
        setChanged(null);
        setPrevious("");
        setRecovery("");
        setCodeFor("");
        setPassword("");
        setUrl("");
      } catch (e2) {
        setError(e2.message);
        setChanged(e2.changed || null);
      } finally {
        setPending(false);
      }
    }
    function edit(s, move2 = false) {
      setPrevious(move2 ? s.url : "");
      setChanged(null);
      setUrl(move2 ? "" : s.url);
      setRecovery("");
      setCodeFor("");
      setPassword("");
      setError("");
      addressInput.current?.scrollIntoView({ behavior: "smooth" });
    }
    return /* @__PURE__ */ React.createElement("div", { className: "servergrid" }, /* @__PURE__ */ React.createElement("section", { className: "sheet" }, /* @__PURE__ */ React.createElement("div", { className: "sheethead" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "eyebrow" }, /* @__PURE__ */ React.createElement("span", { className: "pip" }), " HTTPS"), /* @__PURE__ */ React.createElement("h2", null, tr("\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043A runner", "Connect to a runner"))), /* @__PURE__ */ React.createElement("span", { className: "servericon" }, "\u2301")), /* @__PURE__ */ React.createElement("form", { onSubmit: submit, ref: addressInput }, /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u0410\u0434\u0440\u0435\u0441 runner", "Runner address"),
        value: url,
        onChange: (v) => {
          setUrl(v);
          setChanged(null);
        },
        placeholder: pairedLauncher ? "192.168.10.24:8443" : "https://runner.example.org",
        required: true
      }
    ), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u041F\u0430\u0440\u043E\u043B\u044C \u0441\u0435\u0440\u0432\u0435\u0440\u0430", "Server password"),
        value: password,
        type: "password",
        onChange: setPassword,
        required: true
      }
    ), previous && /* @__PURE__ */ React.createElement("p", { className: "hint" }, tr("\u041D\u043E\u0432\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 \u0434\u043B\u044F", "New address for"), " ", previous, ".", " ", /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          setPrevious("");
          setChanged(null);
        }
      },
      tr("\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0435\u0440\u0435\u043D\u043E\u0441", "Cancel move")
    )), /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, tr(
      "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u0432\u043E\u0438 \u043F\u0440\u043E\u0433\u043E\u043D\u044B \u043F\u043E \u043A\u043E\u0434\u0443",
      "Recover my runs with a code"
    )), /* @__PURE__ */ React.createElement(
      Field,
      {
        label: tr("\u041A\u043E\u0434 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u043A\u043B\u0438\u0435\u043D\u0442\u0430", "Client recovery code"),
        type: "password",
        value: recovery,
        onChange: setRecovery,
        placeholder: tr("\u041A\u043E\u0434 \u043E\u0442 \u044D\u0442\u043E\u0433\u043E runner", "Code for this runner")
      }
    )), /* @__PURE__ */ React.createElement("p", { className: "hint" }, pairedLauncher ? tr(
      "\u041F\u0435\u0440\u0432\u043E\u0435 \u0441\u043E\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u043E \u043F\u0430\u0440\u043E\u043B\u044E. \u041F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u0430\u0434\u0440\u0435\u0441\u0430 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0441\u0432\u0435\u0440\u0438\u0442 \u043A\u043B\u044E\u0447 runner.",
      "Enter the password to pair. The app verifies the runner key when you change the address."
    ) : tr(
      `\u041D\u0443\u0436\u0435\u043D \u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0439 HTTPS. \u0412 RUNNER_PWA_ORIGINS \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 \u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 ${location.origin}.`,
      `Use trusted HTTPS. Add ${location.origin} to RUNNER_PWA_ORIGINS on the runner.`
    )), error && /* @__PURE__ */ React.createElement("p", { className: "error", role: "alert" }, message(error)), changed && /* @__PURE__ */ React.createElement("p", { className: "notice" }, tr("\u041F\u0440\u0435\u0436\u043D\u0438\u0439 \u043A\u043B\u044E\u0447", "Previous key"), " ", changed[0].slice(0, 16), tr("\u2026 \xB7 \u041D\u043E\u0432\u044B\u0439", "\u2026 \xB7 New key"), " ", changed[1].slice(0, 16), "\u2026"), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "primary", disabled: pending }, pending ? tr("\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026", "Connecting\u2026") : changed ? tr("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u043D\u0443 \u043A\u043B\u044E\u0447\u0430", "Confirm key change") : tr("\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F", "Connect")))), /* @__PURE__ */ React.createElement("section", { className: "sheet" }, /* @__PURE__ */ React.createElement("div", { className: "linetitle" }, /* @__PURE__ */ React.createElement("h2", null, tr("\u0421\u0435\u0440\u0432\u0435\u0440\u044B", "Servers")), /* @__PURE__ */ React.createElement("span", { className: "count" }, items.length)), items.length === 0 && /* @__PURE__ */ React.createElement("div", { className: "empty small" }, /* @__PURE__ */ React.createElement("span", { className: "wire" }, "\u2301"), /* @__PURE__ */ React.createElement("h3", null, tr("\u041D\u0435\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0439", "No connections")), /* @__PURE__ */ React.createElement("p", null, tr(
      "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0430\u0434\u0440\u0435\u0441 \u0438 \u043F\u0430\u0440\u043E\u043B\u044C \u0432\u0430\u0448\u0435\u0433\u043E \u043F\u0435\u0440\u0432\u043E\u0433\u043E runner.",
      "Enter the address and password of your first runner."
    ))), items.map((s) => /* @__PURE__ */ React.createElement("div", { className: "servercard", key: s.url }, /* @__PURE__ */ React.createElement("div", { className: "linetitle" }, /* @__PURE__ */ React.createElement("b", null, s.url), /* @__PURE__ */ React.createElement("span", { className: "badge " + s.status }, s.status === "online" ? tr("\u041D\u0430 \u0441\u0432\u044F\u0437\u0438", "Online") : s.status === "lost" ? tr("\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438", "Offline") : tr("\u041D\u0443\u0436\u0435\u043D \u0432\u0445\u043E\u0434", "Sign in required"))), s.snapshot && /* @__PURE__ */ React.createElement("div", { className: "serverstats" }, /* @__PURE__ */ React.createElement("span", null, "k6 ", /* @__PURE__ */ React.createElement("b", null, s.snapshot.k6Version || tr("\u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D", "missing"))), /* @__PURE__ */ React.createElement("span", null, tr(
      "\u041C\u043E\u0438 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0435 / \u043B\u0438\u043C\u0438\u0442 runner",
      "My active runs / runner limit"
    ), " ", /* @__PURE__ */ React.createElement("b", null, s.snapshot.active, "/", s.snapshot.slots)), /* @__PURE__ */ React.createElement("span", null, tr("\u041C\u043E\u0439 \u0432\u044B\u0432\u043E\u0434", "My output"), " ", /* @__PURE__ */ React.createElement("b", null, (s.snapshot.usedBytes / 1048576).toFixed(1), " ", tr("\u041C\u0438\u0411", "MiB")))), s.snapshot && !s.snapshot.ready && /* @__PURE__ */ React.createElement("p", { className: "error" }, tr(
      "\u0414\u043B\u044F \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u0442\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F k6 1.8.0.",
      "Runs require k6 1.8.0."
    )), s.snapshot?.usedBytes >= s.snapshot?.logBudgetMiB * 1048576 && /* @__PURE__ */ React.createElement("p", { className: "error" }, tr(
      "\u0418\u0441\u0447\u0435\u0440\u043F\u0430\u043D \u0431\u044E\u0434\u0436\u0435\u0442 \u0432\u044B\u0432\u043E\u0434\u0430. \u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0433\u043E\u043D\u044B.",
      "Output limit reached. Clear completed runs."
    )), s.notice && /* @__PURE__ */ React.createElement("p", { className: "notice" }, message(s.notice)), /* @__PURE__ */ React.createElement("div", { className: "tools" }, pairedLauncher && knownIdentity(s.url) && /* @__PURE__ */ React.createElement("button", { onClick: () => edit(s, true) }, tr("\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0430\u0434\u0440\u0435\u0441", "Change address")), s.token ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => {
          setCodeFor(codeFor === s.url ? "" : s.url);
          setCopied("");
        }
      },
      tr("\u041A\u043E\u0434 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F", "Recovery code")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => {
          setCodeFor("");
          logout(s);
        }
      },
      tr("\u0412\u044B\u0439\u0442\u0438", "Sign out")
    ), codeFor === s.url && /* @__PURE__ */ React.createElement("div", { className: "field" }, tr(
      "\u041B\u0438\u0447\u043D\u044B\u0439 \u043A\u043E\u0434 \u0434\u043B\u044F \u0432\u0445\u043E\u0434\u0430 \u0438\u0437 \u043D\u043E\u0432\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438",
      "Personal code for signing in from another tab"
    ), /* @__PURE__ */ React.createElement(
      "input",
      {
        "aria-label": tr(
          "\u041B\u0438\u0447\u043D\u044B\u0439 \u043A\u043E\u0434 \u043A\u043B\u0438\u0435\u043D\u0442\u0430",
          "Personal client code"
        ),
        type: "password",
        value: clientCode(s.url) || "",
        readOnly: true,
        onFocus: (e) => e.target.select()
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: async () => {
          try {
            await navigator.clipboard.writeText(
              clientCode(s.url)
            );
            setCopied(s.url);
          } catch {
            setCopied("");
            setError(
              tr(
                "\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u043A\u043E\u0434 \u0432 \u043F\u043E\u043B\u0435 \u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0435\u0433\u043E \u0432\u0440\u0443\u0447\u043D\u0443\u044E.",
                "Select the code and copy it manually."
              )
            );
          }
        }
      },
      copied === s.url ? tr("\u041A\u043E\u0434 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D", "Code copied") : tr("\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u0434", "Copy code")
    ), /* @__PURE__ */ React.createElement("small", null, tr(
      "\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u043A\u043E\u0434 \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435 \u0435\u0433\u043E \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0438\u043B\u0438 \u0432\u044B\u0445\u043E\u0434\u043E\u043C. \u0414\u043B\u044F \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u0442\u0430\u043A\u0436\u0435 \u043D\u0443\u0436\u0435\u043D \u043F\u0430\u0440\u043E\u043B\u044C runner.",
      "Save this code before closing the tab or signing out. You also need the runner password to recover your runs."
    )))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("button", { onClick: () => edit(s) }, tr("\u0412\u043E\u0439\u0442\u0438 \u0441\u043D\u043E\u0432\u0430", "Sign in again")), /* @__PURE__ */ React.createElement("button", { onClick: () => forget(s.url) }, tr("\u0423\u0431\u0440\u0430\u0442\u044C \u0430\u0434\u0440\u0435\u0441", "Remove address"))))))));
  }
  function matchesFilter(state, filter) {
    if (filter === "active") return !terminal(state);
    if (filter === "completed") return state === "finished" || state === "failed";
    if (filter === "stopped") return state === "stopped" || state === "killed";
    return true;
  }
  function App() {
    const saved = useSaved();
    const [lang, setLang] = useState5(language);
    const [filter, setFilter] = useState5("all");
    const [tab, setTab] = useState5("runs"), [serverMap, setServers] = useState5(
      () => Object.fromEntries(getAddresses().map((u) => [u, blank(u)]))
    ), [drafts, setDrafts] = useState5([]), [sel, select] = useState5(""), [pending, setPending] = useState5({}), [errors, setErrors] = useState5({}), [notice, setNotice] = useState5("");
    const controllers = useRef4(/* @__PURE__ */ new Map()).current, counter = useRef4(0), keys = useRef4(/* @__PURE__ */ new Map()).current, locks = useRef4(/* @__PURE__ */ new Set()).current;
    const servers = Object.values(serverMap), live = servers.flatMap(
      (s) => (s.snapshot?.runs || []).map((r) => ({
        key: [s.url, s.snapshot.instanceId, r.id].join("|"),
        r,
        s
      }))
    ).sort((a, b) => b.r.start - a.r.start);
    const visible = live.filter(({ r }) => matchesFilter(r.state, filter));
    const shownDrafts = filter === "all" ? drafts : [];
    const chosen = drafts.find((d) => d.id === sel), selected = live.find((x) => x.key === sel), active = live.filter((x) => !terminal(x.r.state)).length;
    const update = (url, fn) => setServers((old) => {
      if (!old[url]) return old;
      return { ...old, [url]: fn(old[url]) };
    });
    useEffect5(
      () => () => {
        for (const ctrl of controllers.values()) ctrl.abort();
      },
      []
    );
    async function listen(url, token, ctrl) {
      while (!ctrl.signal.aborted) {
        try {
          await sync(url, token, ctrl.signal, (snap) => {
            if (ctrl.signal.aborted) return;
            update(url, (s) => ({
              ...s,
              snapshot: snap,
              at: Date.now(),
              status: "online",
              notice: s.snapshot && snap.instanceId !== s.snapshot.instanceId ? tr(
                "Runner \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0449\u0435\u043D, \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
                "The runner restarted. Previous results are unavailable."
              ) : s.notice
            }));
          });
        } catch (e) {
          if (ctrl.signal.aborted) return;
          if (e.status === 401) {
            update(url, () => ({
              ...blank(url),
              notice: tr(
                "\u0421\u0435\u0441\u0441\u0438\u044F \u0438\u0441\u0442\u0435\u043A\u043B\u0430. \u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0441\u043D\u043E\u0432\u0430.",
                "Session expired. Sign in again."
              )
            }));
            return;
          }
        }
        if (ctrl.signal.aborted) return;
        update(url, (s) => ({ ...s, status: "lost" }));
        await new Promise((r) => setTimeout(r, 1400));
      }
    }
    async function connect(url, password, recovery, previous, replace2) {
      if (serverMap[url]?.token && serverMap[url]?.status !== "lost")
        throw Error(
          tr(
            "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0443\u0436\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u043E \u0432 \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435. \u0414\u043B\u044F \u0441\u043C\u0435\u043D\u044B \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u044B\u0439\u0434\u0438\u0442\u0435.",
            "This tab is already connected. Sign out before switching clients."
          )
        );
      const channel = pairedLauncher ? await pair(url, password, previous, replace2) : null;
      const pin = channel?.identity;
      const aliases = pin ? Object.keys(serverMap).filter(
        (u) => knownIdentity(u) === pin && u !== url
      ) : [];
      const source = previous || aliases.find((u) => clientCode(u));
      const key = !replace2 && recovery || (pin && knownIdentity(url) !== pin ? null : clientCode(url)) || source && clientCode(source);
      const login = (code) => channel ? pairedLogin(channel, code) : call(url, null, "/auth/login", {
        method: "POST",
        body: code ? { password, clientKey: code } : { password }
      });
      let session, notice2 = "";
      try {
        session = await login(key);
      } catch (e) {
        if (e.status !== 410 || recovery || !key) {
          closeLink(null, channel);
          throw e;
        }
        session = await login(null);
        notice2 = tr(
          "Runner \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0449\u0435\u043D. \u0421\u043E\u0437\u0434\u0430\u043D \u043D\u043E\u0432\u044B\u0439 \u043A\u043B\u0438\u0435\u043D\u0442.",
          "The runner restarted. A new client was created."
        );
      }
      if (!session.clientKey)
        throw Error(
          tr(
            "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 runner \u0434\u043E \u0432\u0435\u0440\u0441\u0438\u0438 \u0441 \u0438\u0437\u043E\u043B\u044F\u0446\u0438\u0435\u0439 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432.",
            "Update the runner to a version with client isolation."
          )
        );
      const { accessToken } = session;
      let snap;
      try {
        snap = await call(url, accessToken, "/runs");
      } catch (e) {
        closeLink(accessToken);
        throw e;
      }
      if (clientCode(url) && clientCode(url) !== session.clientKey)
        clearPrivateDrafts(url);
      const moved = aliases.filter(
        (u) => clientCode(u) === session.clientKey || u === previous
      );
      for (const old of moved) {
        controllers.get(old)?.abort();
        controllers.delete(old);
        closeLink(serverMap[old]?.token);
        rememberClient(old, null);
      }
      if (!saveServer(url, pin, moved))
        setNotice(tr(
          "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E. \u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u0432.",
          "Connected. The browser could not save the server list."
        ));
      rememberClient(url, session.clientKey);
      controllers.get(url)?.abort();
      closeLink(serverMap[url]?.token);
      const ctrl = new AbortController();
      controllers.set(url, ctrl);
      setServers((old) => ({
        ...Object.fromEntries(
          Object.entries(old).filter(([u]) => !moved.includes(u))
        ),
        [url]: {
          url,
          token: accessToken,
          notice: notice2,
          snapshot: snap,
          status: "online",
          at: Date.now()
        }
      }));
      listen(url, accessToken, ctrl);
      setDrafts(
        (old) => old.map(
          (d) => d.server && !moved.includes(d.server) ? d : { ...d, server: url }
        )
      );
      select((old) => {
        const parts = old.split("|");
        return moved.includes(parts[0]) ? [url, ...parts.slice(1)].join("|") : old;
      });
    }
    async function logout(s) {
      try {
        await call(s.url, s.token, "/auth/logout", { method: "POST" });
      } catch (e) {
        if (e.status !== 401) {
          setNotice(e.message);
          return;
        }
      }
      controllers.get(s.url)?.abort();
      closeLink(s.token);
      rememberClient(s.url, null);
      clearPrivateDrafts(s.url);
      update(s.url, () => blank(s.url));
    }
    function clearPrivateDrafts(url) {
      for (const draft of drafts) if (draft.server === url) keys.delete(draft.id);
      setDrafts((ds) => ds.filter((d) => d.server !== url));
    }
    function forget(url) {
      if (!removeServer(url))
        setNotice(tr(
          "\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0430\u0434\u0440\u0435\u0441 \u0438\u0437 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E \u0441\u043F\u0438\u0441\u043A\u0430.",
          "The browser could not remove the saved address."
        ));
      rememberClient(url, null);
      clearPrivateDrafts(url);
      controllers.get(url)?.abort();
      setServers((old) => {
        const out = { ...old };
        delete out[url];
        return out;
      });
    }
    function add() {
      openDraft({
        server: servers.find((s) => s.status === "online")?.url || "",
        spec: fresh(++counter.current)
      });
    }
    function openDraft(settings) {
      const d = {
        id: rid(),
        ...settings
      };
      setFilter("all");
      setDrafts((ds) => [d, ...ds]);
      select(d.id);
      setTab("runs");
    }
    function openSaved(item, asCopy) {
      const editing = !asCopy && drafts.find((d) => d.saved?.id === item.id);
      if (editing) {
        setTab("runs");
        setFilter("all");
        select(editing.id);
        return;
      }
      const { id, version, kind, name } = item;
      openDraft({
        spec: clone(item.spec),
        server: item.server || servers.find((s) => s.token)?.url || "",
        saved: asCopy ? null : { id, version, kind, name }
      });
    }
    function saveSettings(draft, item, previous) {
      const error = saved.write(item, previous);
      if (error) return error;
      const { id, version, kind, name } = item;
      setDraft({ ...draft, saved: { id, version, kind, name } });
    }
    function removeSaved(item) {
      const error = saved.write({ id: item.id }, item);
      if (!error)
        setDrafts(
          (ds) => ds.map((d) => d.saved?.id === item.id ? { ...d, saved: null } : d)
        );
      return error;
    }
    function duplicate(spec, server) {
      const defaults = fresh(1);
      spec.load = { ...makeLoad(spec.load.executor), ...spec.load };
      if (!spec.setupAuth.enabled) spec.setupAuth = defaults.setupAuth;
      const suffix = tr(" (\u043A\u043E\u043F\u0438\u044F)", " (copy)");
      spec.name = spec.name.slice(0, 128 - suffix.length) + suffix;
      openDraft({ spec, server });
    }
    function setDraft(d) {
      setDrafts((ds) => ds.map((x) => x.id === d.id ? d : x));
      setErrors((e) => ({ ...e, [d.id]: "" }));
    }
    async function start(d) {
      if (locks.has(d.id)) return;
      locks.add(d.id);
      setPending((b) => ({ ...b, [d.id]: true }));
      setErrors((e) => ({ ...e, [d.id]: "" }));
      try {
        const body = await payload(d.spec);
        if (!body.name.trim())
          body.name = body.requests.find((x) => x.enabled)?.name || tr("\u041F\u0440\u043E\u0433\u043E\u043D", "Run");
        for (const step2 of [
          ...body.requests.filter((x) => x.enabled),
          ...body.setupAuth.enabled ? [body.setupAuth.request] : []
        ])
          if (step2.body.mode === "json")
            try {
              JSON.parse(step2.body.text);
            } catch {
              throw Error(
                tr("\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 JSON-\u0442\u0435\u043B\u043E: ", "Check the JSON body for ") + step2.name
              );
            }
        const fingerprint = JSON.stringify([d.server, body]);
        let prior = keys.get(d.id);
        if (!prior || prior.fingerprint !== fingerprint) {
          prior = { fingerprint, key: rid() };
          keys.set(d.id, prior);
        }
        const s = serverMap[d.server], r = await call(s.url, s.token, "/runs", {
          method: "POST",
          body,
          key: prior.key
        });
        update(
          s.url,
          (x) => x.token === s.token && x.snapshot && x.snapshot.instanceId === s.snapshot.instanceId ? {
            ...x,
            snapshot: {
              ...x.snapshot,
              runs: [
                ...x.snapshot.runs.filter((z) => z.id !== r.id),
                x.snapshot.runs.find((z) => z.id === r.id) || r
              ]
            }
          } : x
        );
        setDrafts((ds) => ds.filter((x) => x.id !== d.id));
        keys.delete(d.id);
        setFilter("all");
        select([s.url, s.snapshot.instanceId, r.id].join("|"));
      } catch (e) {
        setErrors((x) => ({ ...x, [d.id]: e.message }));
      } finally {
        locks.delete(d.id);
        setPending((b) => ({ ...b, [d.id]: false }));
      }
    }
    function discard(d) {
      keys.delete(d.id);
      setDrafts((ds) => ds.filter((x) => x.id !== d.id));
      select("");
    }
    const count = servers.filter((s) => s.status === "online").length;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("div", { className: "brand" }, /* @__PURE__ */ React.createElement("div", { className: "brandmark" }, "\u223F"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("b", null, "k6 ", /* @__PURE__ */ React.createElement("span", null, "Run Console")), /* @__PURE__ */ React.createElement("small", null, tr("\u041F\u0430\u043D\u0435\u043B\u044C \u043D\u0430\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u043E\u0433\u043E \u0442\u0435\u0441\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F", "Load testing dashboard")))), /* @__PURE__ */ React.createElement("div", { className: "header-controls" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "language",
        role: "group",
        "aria-label": tr("\u042F\u0437\u044B\u043A \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430", "Interface language")
      },
      ["en", "ru"].map((code) => /* @__PURE__ */ React.createElement(
        "button",
        {
          key: code,
          type: "button",
          lang: code,
          "aria-pressed": lang === code,
          onClick: () => {
            chooseLanguage(code);
            setLang(code);
          }
        },
        code.toUpperCase()
      ))
    ), /* @__PURE__ */ React.createElement("div", { className: "version" }, "k6 ", /* @__PURE__ */ React.createElement("b", null, "1.8.0")))), /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement("div", { className: "pagehead" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h1", null, tab === "runs" ? tr("\u041F\u0430\u043D\u0435\u043B\u044C \u043F\u0440\u043E\u0433\u043E\u043D\u043E\u0432", "Run dashboard") : tab === "saved" ? tr("\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438", "Saved settings") : tr("\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F", "Connections"))), /* @__PURE__ */ React.createElement("button", { className: "primary new", onClick: add }, tr("\uFF0B \u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0433\u043E\u043D", "\uFF0B New run"))), /* @__PURE__ */ React.createElement("nav", { className: "mainnav" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        className: tab === "runs" ? "active" : "",
        onClick: () => setTab("runs")
      },
      tr("\u041F\u0440\u043E\u0433\u043E\u043D\u044B", "Runs"),
      " ",
      /* @__PURE__ */ React.createElement("i", null, drafts.length + live.length)
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: tab === "saved" ? "active" : "",
        onClick: () => setTab("saved")
      },
      tr("\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435", "Saved"),
      " ",
      /* @__PURE__ */ React.createElement("i", null, saved.items.length)
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: tab === "servers" ? "active" : "",
        onClick: () => setTab("servers")
      },
      tr("\u0421\u0435\u0440\u0432\u0435\u0440\u044B", "Servers"),
      " ",
      /* @__PURE__ */ React.createElement("i", null, servers.length)
    ), /* @__PURE__ */ React.createElement("span", { className: "connectcount" }, /* @__PURE__ */ React.createElement("span", { className: "pip " + (count ? "running" : "") }), count, " ", tr("\u043D\u0430 \u0441\u0432\u044F\u0437\u0438", "online"))), notice && /* @__PURE__ */ React.createElement("p", { className: "notice", role: "status" }, message(notice), " ", /* @__PURE__ */ React.createElement("button", { onClick: () => setNotice("") }, tr("\u0417\u0430\u043A\u0440\u044B\u0442\u044C", "Close"))), tab === "saved" ? /* @__PURE__ */ React.createElement(
      SavedList,
      {
        items: saved.items,
        open: openSaved,
        remove: removeSaved
      }
    ) : tab === "servers" ? /* @__PURE__ */ React.createElement(
      Servers,
      {
        servers: serverMap,
        connect,
        logout,
        forget
      }
    ) : /* @__PURE__ */ React.createElement("div", { className: "workspace" }, /* @__PURE__ */ React.createElement("aside", null, /* @__PURE__ */ React.createElement("div", { className: "railhead" }, /* @__PURE__ */ React.createElement("h3", null, tr("\u041C\u043E\u0438 \u043F\u0440\u043E\u0433\u043E\u043D\u044B", "My runs")), /* @__PURE__ */ React.createElement("span", null, active, " ", tr("\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0445", "active"))), /* @__PURE__ */ React.createElement(
      "select",
      {
        className: "run-filter",
        "aria-label": tr("\u0424\u0438\u043B\u044C\u0442\u0440 \u043F\u0440\u043E\u0433\u043E\u043D\u043E\u0432", "Filter runs"),
        value: filter,
        onChange: (event) => {
          const next = event.target.value;
          setFilter(next);
          if (chosen && next !== "all" || selected && !matchesFilter(selected.r.state, next))
            select(
              live.find((x) => matchesFilter(x.r.state, next))?.key || ""
            );
        }
      },
      /* @__PURE__ */ React.createElement("option", { value: "all" }, tr("\u0412\u0441\u0435", "All")),
      /* @__PURE__ */ React.createElement("option", { value: "active" }, tr("\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0435", "Active")),
      /* @__PURE__ */ React.createElement("option", { value: "completed" }, tr("\u0417\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0435", "Completed")),
      /* @__PURE__ */ React.createElement("option", { value: "stopped" }, tr("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044B\u0435", "Stopped"))
    ), /* @__PURE__ */ React.createElement("div", { className: "run-cards" }, shownDrafts.map((d) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: d.id,
        className: "card " + (sel === d.id ? "selected" : ""),
        onClick: () => select(d.id)
      },
      /* @__PURE__ */ React.createElement("small", null, /* @__PURE__ */ React.createElement("span", { className: "pip" }), " ", tr("\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A", "Draft")),
      /* @__PURE__ */ React.createElement("strong", null, d.spec.name || tr("\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0433\u043E\u043D", "New run")),
      /* @__PURE__ */ React.createElement("code", null, d.spec.load.executor)
    )), visible.map(({ r, s, key }) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key,
        className: "card " + (sel === key ? "selected" : ""),
        onClick: () => select(key)
      },
      /* @__PURE__ */ React.createElement("small", null, /* @__PURE__ */ React.createElement("span", { className: "pip " + r.state }), s.status === "lost" ? tr("\u0421\u0432\u044F\u0437\u044C \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u0430", "Connection lost") : states()[r.state]),
      /* @__PURE__ */ React.createElement("strong", null, r.name),
      /* @__PURE__ */ React.createElement("code", null, s.url.replace("https://", ""), " \xB7 ", r.id.slice(0, 6))
    )), filter !== "all" && !visible.length && /* @__PURE__ */ React.createElement("p", { className: "railhint" }, tr(
      "\u041D\u0435\u0442 \u043F\u0440\u043E\u0433\u043E\u043D\u043E\u0432 \u0441 \u0442\u0430\u043A\u0438\u043C \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u043C.",
      "No runs match this filter."
    )), filter === "all" && drafts.length + live.length === 0 && /* @__PURE__ */ React.createElement("p", { className: "railhint" }, tr(
      "\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0432\u0430\u0448\u0438 \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A\u0438 \u0438 \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0435 \u0442\u0435\u0441\u0442\u044B.",
      "Your drafts and runs will appear here."
    )))), /* @__PURE__ */ React.createElement("div", { className: "content" }, chosen ? /* @__PURE__ */ React.createElement(
      Draft,
      {
        key: chosen.id,
        draft: chosen,
        servers: serverMap,
        onDraft: setDraft,
        save: (item, previous) => saveSettings(chosen, item, previous),
        start: () => start(chosen),
        discard: () => discard(chosen),
        error: errors[chosen.id],
        pending: pending[chosen.id]
      }
    ) : selected ? /* @__PURE__ */ React.createElement(
      Live,
      {
        key: selected.key,
        s: selected.s,
        r: selected.r,
        onDuplicate: (spec) => duplicate(spec, selected.s.url),
        onRemove: () => select("")
      }
    ) : /* @__PURE__ */ React.createElement("div", { className: "sheet empty" }, /* @__PURE__ */ React.createElement("div", { className: "wave" }, /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null)), /* @__PURE__ */ React.createElement("h2", null, live.length + drafts.length ? tr("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0440\u043E\u0433\u043E\u043D", "Select a run") : tr("\u041F\u0435\u0440\u0432\u044B\u0439 \u043D\u0430\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0433\u043E\u043D", "Your first load test")), /* @__PURE__ */ React.createElement("p", null, live.length + drafts.length ? tr(
      "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u0441\u043B\u0435\u0432\u0430 \u0434\u043B\u044F \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A \u0438\u043B\u0438 \u043A\u043E\u043D\u0441\u043E\u043B\u0438.",
      "Select a run to view its settings or console."
    ) : tr(
      "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 runner \u043F\u043E IP \u0438\u043B\u0438 HTTPS-\u0430\u0434\u0440\u0435\u0441\u0443. \u0417\u0430\u0442\u0435\u043C \u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043F\u0440\u043E\u0433\u043E\u043D \u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 HTTP-\u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0439.",
      "Connect to a runner by IP or HTTPS URL. Create a run and configure its HTTP requests."
    )), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "primary",
        onClick: count ? add : () => setTab("servers")
      },
      count ? tr("\uFF0B \u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0433\u043E\u043D", "\uFF0B New run") : tr("\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0441\u0435\u0440\u0432\u0435\u0440", "Connect a server")
    ))))));
  }
  initializeClientIdentity().then(
    () => ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null))
  );
  if ("serviceWorker" in navigator)
    navigator.serviceWorker.register("./sw.js").catch(() => {
    });
})();
