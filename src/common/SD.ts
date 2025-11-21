export const baseUrl = "http://10.103.0.17/cs67/api/ttee"
export const baseUrlAPI = baseUrl + "/api/";
import { Platform } from "react-native";

//export const userTest = 'daa13235-883e-4de7-bf1a-2ec23dd4f59b';
export const IOS = Platform.OS == "ios"

export enum SD_Roles {
  ADMIN = "admin",
  CUSTOMER = "customer",
}

export enum SD_Status {
  PENDING = "Pending",
  CONFIRMED = "Confirmed",
  BEING_COOKED = "Being Cooked",
  READY_FOR_PICKUP = "Ready for Pickup",
  COMPLETED = "Completed",
  CANCELLED = "Cancelled",
}

export enum SD_Categories {
  APPETIZER = "Appetizer",
  ENTREE = "Entree",
  DESSERT = "Dessert",
  BEVERAGES = "Beverages",
}

export enum SD_SortTypes {
  PRICE_LOW_HIGH = "Price Low - High",
  PRICE_HIGH_LOW = "Price High - Low",
  NAME_A_Z = "Name A - Z",
  NAME_Z_A = "Name Z - A",
}

export enum SD_PerPage {
  PERPAGE0 = "1",
  PERPAGE1 = "2",
  PERPAGE2 = "5",
  PERPAGE3 = "10",
  PERPAGE4 = "20",
}
