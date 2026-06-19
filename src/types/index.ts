export interface AuthUser {
  serial: string;
  name: string;
  email: string;
  role: "bench_employee" | "seat_publisher";
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface MatchResult {
  pass: boolean;
  score: number;
  explanation: string;
  skills_matched: string[];
  skills_missing: string[];
  stop_reason: string | null;
  timezone_warning: string | null;
}

export interface ProformaRisk {
  risk: "none" | "low" | "medium" | "high";
  signals: string[];
}

export interface SeatMatch {
  seat_id: string;
  title: string;
  client_name: string;
  industry: string | null;
  project_name: string | null;
  work_location_city: string | null;
  work_location_country: string | null;
  remote_working: boolean;
  start_date: string | null;
  end_date: string | null;
  positions_required: number;
  positions_filled: number;
  match: MatchResult;
  proforma_risk: ProformaRisk;
}

export interface SeatMatchesResponse {
  matches: SeatMatch[];
  filtered_out: { seat_id: string; title: string; reason: string | null }[];
}

export interface SeatSearchResult {
  seat_id: string;
  title: string;
  client_name: string;
  industry: string | null;
  work_location_city: string | null;
  work_location_country: string | null;
  remote_working: boolean;
  start_date: string | null;
  relevance_score: number;
  match: MatchResult | null;
  proforma_risk: ProformaRisk;
}

export interface Application {
  id: number;
  project_seat_id: string;
  employee_serial: string;
  status: "applied" | "shortlisted" | "selected" | "rejected";
  match_score: number | null;
  match_explanation: string | null;
  skills_matched: string[];
  skills_missing: string[];
  proforma_risk: "none" | "low" | "medium" | "high";
  proforma_signals: string[];
  applied_at: string;
  project: {
    title: string;
    client_name: string | null;
    client_confidential: boolean;
    industry: string | null;
    work_location_city: string | null;
    start_date: string | null;
    status: string;
  };
}

export interface SeatCandidate {
  id: number;
  project_seat_id: string;
  employee_serial: string;
  status: "applied" | "shortlisted" | "selected" | "rejected";
  match_score: number | null;
  match_explanation: string | null;
  skills_matched: string[];
  skills_missing: string[];
  proforma_risk: "none" | "low" | "medium" | "high";
  proforma_signals: string[];
  applied_at: string;
  employee: {
    serial: string;
    name: string;
    email: string;
    address_city: string | null;
    address_country: string | null;
    practice: string | null;
    business_unit: string | null;
  };
}

export interface SeatDetail {
  seat_id: string;
  title: string;
  status: string;
  candidate_tracking_status: string;
  fulfillment_risk: string | null;
  professionals_in_play: number;
  positions_required: number;
  positions_filled: number;
  start_date: string;
  end_date: string;
  client_name: string;
  client_confidential: boolean;
  project_name: string | null;
  project_type: string | null;
  project_description: string | null;
  industry: string | null;
  sector: string | null;
  contract_type: string | null;
  contract_owner: string | null;
  service_line: string | null;
  service: string | null;
  service_area: string | null;
  required_skills: string | null;
  nice_to_have_skills: string | null;
  requested_band_low: string | null;
  requested_band_high: string | null;
  requested_languages: string[];
  remote_working: boolean;
  needed_on_site: boolean;
  work_location_country: string | null;
  work_location_city: string | null;
  hours_per_week: number | null;
  citizenship_or_residency_required: boolean;
  security_clearance: string | null;
  additional_comments: string | null;
}

export interface EmployeeProfile {
  serial: string;
  name: string;
  email: string;
  slack_handle: string | null;
  phone_mobile: string | null;
  phone_office: string | null;
  preferred_contact: string | null;
  primary_language: string;
  work_location_code: string | null;
  address_city: string | null;
  address_country: string | null;
  address_building: string | null;
  address_floor: string | null;
  business_unit: string | null;
  practice: string | null;
  department_name: string | null;
  organization_hierarchy: string | null;
  peers_count: number;
  credentials: {
    name: string;
    issuer: string | null;
    level: string | null;
    type: string | null;
  }[];
  expertise_roles: {
    role_title: string;
    role_description: string | null;
    specialties: string[];
  }[];
}

export interface EmployeeCv {
  serial: string;
  cv_language: string;
  cv_updated_at: string;
  overview: string;
  key_skills: Record<string, string[]>;
  ibm_assignments: {
    role_title: string;
    client_name: string;
    location: string;
    date_from: string;
    date_to: string | null;
    description: string;
    contribution: string[];
  }[];
  work_experience: {
    role_title: string;
    company_name: string;
    location: string;
    date_from: string;
    date_to: string;
    description: string;
  }[];
  industry_experience: { industry: string; proficiency: string }[];
  education: {
    degree_title: string;
    institution: string;
    country: string;
    graduation_year: number;
    specialization: string;
  }[];
  languages: {
    language: string;
    spoken_proficiency: string;
    written_proficiency: string;
  }[];
}
