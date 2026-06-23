// scheduler.js
const action = process.env.ACTION; // start | stop
const targets = (process.env.TARGET_SERVICES || "")
  .split(",")
  .map(s => s.trim())
  .filter(Boolean);

const orderStart = ["db", "cache", "queue", "api", "web", "workers"];
const orderStop  = ["workers", "api", "web", "queue", "cache", "db"];

// Mapear aliases para IDs reais dos serviços
const serviceMap = {
  db: "srv_xxx",
  cache: "srv_yyy",
  queue: "srv_zzz",
  api: "srv_aaa",
  web: "srv_bbb",
  workers: "srv_ccc"
};

async function scaleService(serviceId, replicas) {
  // Chamada à API da Railway com seu token
  // (use endpoint/mutation atuais da documentação oficial)
  // Logue request/response para auditoria
}

(async () => {
  if (!["start", "stop"].includes(action)) throw new Error("ACTION inválida");

  const sequence = action === "start" ? orderStart : orderStop;
  const filtered = sequence.filter(k => targets.includes(k));

  for (const key of filtered) {
    const replicas = action === "start" ? 1 : 0;
    await scaleService(serviceMap[key], replicas);
    console.log(`${action.toUpperCase()} ${key} -> ${replicas}`);
  }

  console.log("Concluído.");
})();
