import Parse from "./parse";

export type MatchRecord = {
  objectId: string;
  name: string;
  score1: number;
  score2: number;
};

export async function getMatches(): Promise<MatchRecord[]> {
  const result = await Parse.Cloud.run("getMatches");
  return (result || []).map((m: any) => ({
    objectId: m.id || m.objectId || (m.get && m.get("objectId")),
    name: typeof m.get === "function" ? m.get("name") : m.name,
    score1: typeof m.get === "function" ? m.get("score1") : m.score1,
    score2: typeof m.get === "function" ? m.get("score2") : m.score2,
  })).filter((x: any) => Boolean(x.objectId));
}

export async function addMatch(name: string, score1: number, score2: number): Promise<any> {
  if (!Number.isFinite(score1) || !Number.isFinite(score2)) {
    throw new Error("Les scores doivent être des nombres valides.");
  }
  if (score1 < 0 || score2 < 0) {
    throw new Error("Les scores doivent être positifs ou nuls.");
  }
  return await Parse.Cloud.run("addMatch", { name, score1, score2 });
}

export async function deleteMatch(id: string): Promise<any> {
  return await Parse.Cloud.run("deleteMatch", { id });
}
