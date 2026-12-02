/**
 * OpenAPI definition
 * v0
 * DO NOT MODIFY - This file has been generated using oazapfts.
 * See https://www.npmjs.com/package/oazapfts
 */
import * as Oazapfts from "@oazapfts/runtime";
export const defaults: Oazapfts.Defaults<Oazapfts.CustomHeaders> = {
    headers: {},
    baseUrl: "http://localhost:8080"
};
const oazapfts = Oazapfts.runtime(defaults);
export const servers = {
    generatedServerUrl: "http://localhost:8080"
};
export type EmployeeDto = {
    id?: number;
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string;
};
export function getAllEmployees(opts?: Oazapfts.RequestOpts) {
    return oazapfts.fetchJson<{
        status: 200;
        data: EmployeeDto[];
    }>("/worklog/employees", {
        ...opts
    });
}
/**
 * Get employee by ID
 */
export function getEmployeeById(id: number, opts?: Oazapfts.RequestOpts) {
    return oazapfts.fetchJson<{
        status: 200;
        data: EmployeeDto;
    } | {
        status: 404;
        data: EmployeeDto;
    }>(`/worklog/employees/${encodeURIComponent(id)}`, {
        ...opts
    });
}
export function hello(opts?: Oazapfts.RequestOpts) {
    return oazapfts.fetchText("/worklog/hello", {
        ...opts
    });
}
export function hello2(opts?: Oazapfts.RequestOpts) {
    return oazapfts.fetchText("/worklog/hello", {
        ...opts,
        method: "PUT"
    });
}
export function hello1(opts?: Oazapfts.RequestOpts) {
    return oazapfts.fetchText("/worklog/hello", {
        ...opts,
        method: "POST"
    });
}
export function hello3(opts?: Oazapfts.RequestOpts) {
    return oazapfts.fetchText("/worklog/hello", {
        ...opts,
        method: "DELETE"
    });
}
export function hello6(opts?: Oazapfts.RequestOpts) {
    return oazapfts.fetchText("/worklog/hello", {
        ...opts,
        method: "OPTIONS"
    });
}
export function hello5(opts?: Oazapfts.RequestOpts) {
    return oazapfts.fetchText("/worklog/hello", {
        ...opts,
        method: "HEAD"
    });
}
export function hello4(opts?: Oazapfts.RequestOpts) {
    return oazapfts.fetchText("/worklog/hello", {
        ...opts,
        method: "PATCH"
    });
}
