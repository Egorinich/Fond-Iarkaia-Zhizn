import { Router, type IRouter } from "express";

const router: IRouter = Router();

const directionLabel: Record<string, string> = {
  elderly: "Помощь пожилым",
  children: "Детям-сиротам",
  any: "Куда нужнее",
};

router.post("/donate", async (req, res): Promise<void> => {
  const { name, email, amount, direction, comment } = req.body ?? {};

  if (
    typeof name !== "string" || !name.trim() ||
    typeof email !== "string" || !email.includes("@") ||
    typeof amount !== "number" || amount <= 0 ||
    !["elderly", "children", "any"].includes(direction)
  ) {
    res.status(400).json({ error: "Некорректные данные формы" });
    return;
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    req.log.warn("Telegram credentials not configured");
    res.status(500).json({ error: "Уведомления не настроены" });
    return;
  }

  const text =
    `Новое пожертвование!\n\n` +
    `Имя: ${name}\n` +
    `Email: ${email}\n` +
    `Сумма: ${amount.toLocaleString("ru")} ₽\n` +
    `Направление: ${directionLabel[direction] ?? direction}` +
    (comment ? `\nКомментарий: ${comment}` : "");

  const tgRes = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    }
  );

  if (!tgRes.ok) {
    const body = await tgRes.text();
    req.log.error({ status: tgRes.status, body }, "Telegram API error");
    res.status(502).json({ error: "Ошибка отправки уведомления" });
    return;
  }

  req.log.info({ name, email, amount, direction }, "Donation notification sent");
  res.json({ ok: true });
});

export default router;
