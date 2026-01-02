// src/types/car.ts
export type FollowingDistance = 'short' | 'medium' | 'long';

export interface AdaptiveCruiseState {
 enabled: boolean;
 targetSpeed: number; // km/h
 followingDistance: FollowingDistance;
}

export interface BlindSpotState {
 enabled: boolean;
 leftWarning: boolean;
 rightWarning: boolean;
}

export interface LaneKeepingState {
 enabled: boolean;
 laneOffset: number; // -1 (left) to 1 (right)
}

export type ParkingMode = 'idle' | 'scanning' | 'parking' | 'parked';

export interface AutoParkingState {
 enabled: boolean;
 mode: ParkingMode;
 progress: number; // 0 - 100
}

export interface EmergencyStopState {
 engaged: boolean;
}
