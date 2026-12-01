import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";

const REMINDER_HOUR = 9; // reminders fire at 9:00 AM local time

const STEPS = [
  { offset: -3, title: "3 days left" },
  { offset: -2, title: "2 days left" },
  { offset: -1, title: "1 day left" },
  { offset: 1, title: "Overdue" },
];

// "2026-12-04" + offset days -> local Date at REMINDER_HOUR
const at = (dueStr, offsetDays) => {
  const [y, m, d] = dueStr.split("-").map(Number);
  return new Date(y, m - 1, d + offsetDays, REMINDER_HOUR, 0, 0);
};

export const syncNotifications = async (todos) => {
  if (!Capacitor.isNativePlatform()) return; // skip in the browser

  try {
    const perm = await LocalNotifications.requestPermissions();
    if (perm.display !== "granted") return;

    const pending = await LocalNotifications.getPending();
    if (pending.notifications.length) {
      await LocalNotifications.cancel({ notifications: pending.notifications });
    }

    const now = new Date();
    const notifications = [];
    let id = 1;

    for (const todo of todos) {
      if (todo.done) continue;
      for (const step of STEPS) {
        const when = at(todo.dueDate, step.offset);
        if (when <= now) continue; // don't schedule the past
        notifications.push({
          id: id++,
          title: step.title,
          body: todo.text,
          schedule: { at: when, allowWhileIdle: true },
        });
      }
    }

    if (notifications.length) {
      await LocalNotifications.schedule({ notifications });
    }
  } catch (err) {
    console.error("Notification sync failed:", err);
  }
};