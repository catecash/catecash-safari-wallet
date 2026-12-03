import { CATE_NETWORKS } from './networks.js';
function gatewayNetwork(network, token) {
  if (!Object.hasOwn(CATE_NETWORKS, network)) throw new Error('Unknown Catecash network.');
  const expected = CATE_NETWORKS[network];
  if (!token) return expected;
  if (!expected.tokenGateway) throw new Error('CATE-20 requires the DevNet gateway.');
  return { ...expected, gateway: expected.tokenGateway };
}
function assertNetwork(data, expected) {
  if (data?.chain !== expected.chain || data?.genesis !== expected.genesis || !Number.isSafeInteger(data.height) || data.height < 1) throw new Error('Gateway has the wrong Catecash chain.');
  return data;
}
async function json(response) {
  if (!response.ok) {
    const error = new Error(response.status === 422 ? 'The Catecash node rejected the transaction.' : 'Catecash gateway is unavailable.');
    error.status = response.status;
    throw error;
  }
  return response.json();
}
export async function gatewayStatus(network, token = false) {
  const expected = gatewayNetwork(network, token);
  return assertNetwork(await json(await fetch(expected.gateway + '/status', { cache: 'no-store' })), expected);
}
export async function spendableUtxos(network, address, token = false) {
  const expected = gatewayNetwork(network, token);
  const url = expected.gateway;
  const [status, data] = await Promise.all([
    fetch(url + '/status').then(json),
    fetch(url + '/utxos/' + encodeURIComponent(address)).then(json)
  ]);
  assertNetwork(status, expected); assertNetwork(data, expected);
  if (data.address !== address || !Array.isArray(data.utxos) || Math.abs(status.height - data.height) > 2) throw new Error('Gateway returned inconsistent UTXOs.');
  return data;
}
export async function broadcastCate(network, rawHex, token = false) {
  const expected = gatewayNetwork(network, token);
  const result = await json(await fetch(expected.gateway + '/broadcast', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ raw_hex: rawHex, chain: expected.chain, genesis: expected.genesis })
  }));
  assertNetwork(result, expected);
  if (!/^[0-9a-fA-F]{64}$/.test(result.txid)) throw new Error('Gateway returned an invalid transaction ID.');
  return result.txid;
}
