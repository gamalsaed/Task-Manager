import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCustomDate(input: Date | string | number): string {
  const date = new Date(input);

  const day = date.getDate();
  const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
  const month = date.toLocaleDateString("en-US", { month: "long" });
  const year = date.getFullYear();

  return `${day} ${weekday} ${month} ${year}`;
}
export type User = {
  _id: string;
  name: string;
  email: string;
  role: "Manager" | "TeamLeader" | "Employee";
  password: string;
  phone: string;
  createdAt: string;
  updatedAt?: string;
  __v?: number;
  team?: {
    name: string;
  };
  titleJop: string;
  id: string;
};

export type Project = {
  _id: string;
  name: string;
  description?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type Member = User & {
  joinedAt?: string;
  position?: string;
};

export type Team = {
  _id: string;
  name: string;
  teamLeader: User;
  members: Member[];
  projects: Project[];
  createdAt: string;
  updatedAt: string;
  __v: number;
  selected?: boolean;
};

export type LoginData = {
  email: string;
  password: string;
};

export type signUpArg = {
  name: string;
  email: string;
  password: string;
  cPassword?: string;
  role: string;
  team: string;
  titleJop: string;
};

export function setCookie(name: string, value: string, days = 7): void {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(
    value
  )}; expires=${expires}; path=/`;
}

export function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : null;
}

export function deleteCookie(name: string): void {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

const api = "https://task-manger-blush.vercel.app";

export async function getTeams() {
  const tokenKey = getCookie("token");
  const data = await fetch(`${api}/api/v1/team/all`, {
    headers: {
      token: `${tokenKey}`,
    },
  });
  if (!data.ok) {
    return new Error("404 could not find the data");
  }
  const result = await data.json();

  return result;
}

export async function getUsers() {
  const tokenKey = getCookie("token");
  const data = await fetch(`${api}/api/v1/user/all`, {
    headers: {
      token: `${tokenKey}`,
    },
  });

  console.log(data.status);
  if (!data.ok || data.status === 500) {
    return new Error("404 could not find the data");
  }
  const result = await data.json();

  return result.allUsers;
}

export async function getUser<T>(id: T) {
  const tokenKey = getCookie("token");
  const data = await fetch(`${api}/api/v1/user/one-user/${id}`, {
    headers: {
      token: `${tokenKey}`,
    },
  });

  if (!data.ok) {
    return new Error("404 could not find the data");
  }
  const result = await data.json();

  return result;
}
// /api/v1/user/one-user/68f8fcda34128850e78a26c3
export async function loginAuth(data: LoginData) {
  const response = await fetch(`${api}/api/v1/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Login Faild");
  }
  const res = await response.json();
  setCookie("token", res.token);
  return res;
}

export async function signUp(data: LoginData) {
  const response = await fetch(`${api}/api/v1/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Sign Up Faild");
  }
  const res = await response.json();
  return res;
}

type department = {
  name: string;
  teamLeader: string;
};

export async function createDepartment(data: department) {
  const tokenKey = getCookie("token");
  const response = await fetch(`${api}/api/v1/team/add-team`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: tokenKey as string,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("404 could not find the data");
  }
  const res = await response.json();
  return res;
}

export async function deleteDepartment(id: string) {
  const tokenKey = getCookie("token");
  const response = await fetch(`${api}/api/v1/team/delete-team/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      token: tokenKey as string,
    },
  });

  if (!response.ok) {
    throw new Error("404 could not find the data");
  }
  const res = await response.json();
  return res;
}

type UpdateDepartmentArg = {
  data: department;
  id: string | undefined;
};

export async function updateDepartment({ data, id }: UpdateDepartmentArg) {
  const tokenKey = getCookie("token");
  const response = await fetch(`${api}/api/v1/team/update-team/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      token: tokenKey as string,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("500 could not update data");
  }
  const res = await response.json();
  return res;
}

export async function addMemberToDepartment({
  userId,
  depId,
}: {
  userId: unknown;
  depId: unknown;
}) {
  const tokenKey = getCookie("token");
  const response = await fetch(`${api}/api/v1/team/add-member/${depId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      token: tokenKey as string,
    },
    body: JSON.stringify({ members: userId }),
  });

  if (!response.ok) {
    throw new Error("500 could not add this member");
  }
  const res = await response.json();
  return res;
}
export async function removeMemberFromDepartment({
  userId,
  depId,
}: {
  userId: unknown;
  depId: unknown;
}) {
  const tokenKey = getCookie("token");
  const response = await fetch(`${api}/api/v1/team/delete-memeber/${depId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      token: tokenKey as string,
    },
    body: JSON.stringify({ members: userId }),
  });

  if (!response.ok) {
    throw new Error("500 could not add this member");
  }
  const res = await response.json();
  return res;
}

export async function getDepartment<T>(id: T) {
  const tokenKey = getCookie("token");
  const response = await fetch(`${api}/api/v1/team/one-team/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token: tokenKey as string,
    },
  });

  if (!response.ok) {
    throw new Error("404 could not find the department");
  }
  const res = await response.json();
  return res;
}

type Task = {
  name: string;
  description: string;
  teams: any[];
};
export async function createProject(data: Task) {
  const tokenKey = getCookie("token");
  const response = await fetch(`${api}/api/v1/project/add-project`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: tokenKey as string,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("404 could not Add the project");
  }
  const res = await response.json();
  return res;
}

export async function getProjects() {
  const tokenKey = getCookie("token");
  const response = await fetch(`${api}/api/v1/project/all`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token: tokenKey as string,
    },
  });

  if (!response.ok) {
    throw new Error("404 could not find the projects");
  }
  const res = await response.json();
  return res;
}

export async function getProject<T>(id: T) {
  const tokenKey = getCookie("token");
  const response = await fetch(`${api}/api/v1/project/one-project/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      token: tokenKey as string,
    },
  });

  if (!response.ok) {
    throw new Error("404 could not find the project");
  }
  const res = await response.json();
  return res;
}
