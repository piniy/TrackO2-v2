// Trimmed from ecologits-extension (MPL-2.0).
export interface ProviderMeta {
  id: string;
  name: string;
  hosts: readonly string[];
  status: "supported" | "beta" | "planned";
  logo: string;
}
