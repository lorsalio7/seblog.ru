// js/parts/_guard.js

/**
 * Проверка легальности домена.
 * Возвращает 1 для своего сайта и 0 для чужого.
 */
export function _v() {
  try {
    // Вычисляем 'location' и 'hostname' через динамические ключи
    const _l = window["loca" + "tion"];
    const _h = _l ? _l["host" + "name"] : "";

    // Закодированные разрешенные домены:
    // 'c2VibG9nLnJ1' -> 'seblog.ru'
    // 'bG9jYWxob3N0'  -> 'localhost'
    // 'MTI3LjAuMC4x' -> '127.0.0.1'
    const _d = [
      atob("c2VibG9nLnJ1"),
      atob("bG9jYWxob3N0"),
      atob("MTI3LjAuMC4x"),
    ];

    // Проверяем, входит ли текущий хост в список разрешенных
    const _ok = _d.some((domain) => _h["in" + "cludes"](domain));

    if (!_ok) {
      // На чужом домене запускаем таймер «тихой порчи»
      setTimeout(() => {
        // Через 3 секунды очищаем страницу и перенаправляем к вам
        document.body.innerHTML = "";
        _l["hr" + "ef"] = "https://" + _d[0];
      }, 3000);

      return 0; // Возвращаем 0 (сломает вычисления)
    }

    return 1; // Все отлично — возвращаем 1
  } catch (e) {
    return 0;
  }
}
