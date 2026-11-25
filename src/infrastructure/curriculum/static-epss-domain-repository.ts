import {
  EPSS_DOMAINS,
  type EpssDomainRepository,
  type EpssDomainSpec,
} from "@/domain/curriculum/epss-domains";

/** Static repository serving official BPS EPSS domain weights and structure. */
export class StaticEpssDomainRepository implements EpssDomainRepository {
  listDomains(): readonly EpssDomainSpec[] {
    return EPSS_DOMAINS;
  }
}
