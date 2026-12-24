export function isDockerProcess(listener) {
  return /docker|vpnkit/i.test(listener.process ?? "");
}

export function isForwarderProcess(listener) {
  return isDockerProcess(listener) || /^(wslrelay|wslhost)(\.exe)?$/i.test(listener.process ?? "");
}

function normalize(address) {
  return address.toLowerCase().replace(/^\[(.*)\]$/, "$1").replace(/^::ffff:/, "");
}

export function addressesOverlap(left, right) {
  // Missing metadata and IPv6 wildcards cannot rule out a shared binding.
  if (!left || !right) return true;
  const a = normalize(left);
  const b = normalize(right);
  if (["*", "::"].includes(a) || ["*", "::"].includes(b)) return true;
  if (a === b) return true;
  if (a === "0.0.0.0" && !b.includes(":")) return true;
  return b === "0.0.0.0" && !a.includes(":");
}
