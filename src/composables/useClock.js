import { onBeforeUnmount, onMounted, ref } from "vue";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export function useClock() {
  const time = ref(fmt.format(new Date()));
  let timer;
  onMounted(() => {
    timer = setInterval(() => (time.value = fmt.format(new Date())), 1000);
  });
  onBeforeUnmount(() => clearInterval(timer));
  return time;
}
