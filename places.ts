import type { CampusPlace } from "./types";
// Only a campus-area map focus is supplied here. Do not treat sample records as verified UDSM destinations.
export const campusCenter = { latitude: -6.7735, longitude: 39.2390 };
export const starterPlaces: CampusPlace[] = [
 {id:"sample-library",name:"UDSM Library",category:"Library",description:"Sample directory entry. Confirm the exact entrance and pin with UDSM before relying on it for navigation.",latitude:-6.7732,longitude:39.2393,address:"Mlimani Campus",verification_status:"needs_review",source:"Starter sample — requires UDSM verification"},
 {id:"sample-nkrumah",name:"Nkrumah Hall",category:"Accommodation",description:"Sample directory entry. Confirm the exact entrance and pin with UDSM before relying on it for navigation.",latitude:-6.7746,longitude:39.2408,address:"Mlimani Campus",verification_status:"needs_review",source:"Starter sample — requires UDSM verification"},
 {id:"sample-admin",name:"Main Administration",category:"Administration",description:"Sample directory entry. Confirm the exact entrance and pin with UDSM before relying on it for navigation.",latitude:-6.7725,longitude:39.2380,address:"Mlimani Campus",verification_status:"needs_review",source:"Starter sample — requires UDSM verification"}
];
