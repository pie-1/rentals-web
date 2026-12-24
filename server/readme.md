credentials

## admin login response
{
    "statusCode": 200,
    "data": {
        "user": {
            "_id": "6b2d1edb3fb37904d008578d",
            "name": "Admin User",
            "email": "owner1@example.com",
            "role": "admin",
            "isOwner": false,
            "ownerVerified": false,
            "commissionRate": 0.1,
            "avatar": null,
            "licenseStatus": "none",
            "savedVehicles": [],
            "isActive": true,
            "createdAt": "2026-12-24T13:32:11.300Z",
            "updatedAt": "2026-12-24T13:35:18.561Z",
            "lastLoginAt": "2026-12-24T13:35:18.560Z"
        },
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2YjJkMWVkYjNmYjM3OTA0ZDAwODU3OGQiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3OTgxMTkzMTgsImV4cCI6MTc5ODcyNDExOH0.o0ootDzhpyx7sLyHHPOkgLBoJCeckiEApJgkdNNFls4"
    },
    "message": "Logged in",
    "success": true
}


## vehicle owner response
{
    "statusCode": 200,
    "data": {
        "user": {
            "_id": "6b2d1ff73fb37904d008578e",
            "name": "Vehicle Owner",
            "email": "owner2@example.com",
            "role": "user",
            "isOwner": true,
            "ownerVerified": true,
            "commissionRate": 0.1,
            "avatar": null,
            "licenseStatus": "none",
            "savedVehicles": [],
            "isActive": true,
            "createdAt": "2026-12-24T13:36:55.899Z",
            "updatedAt": "2026-12-24T13:37:52.090Z",
            "lastLoginAt": "2026-12-24T13:37:52.090Z"
        },
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2YjJkMWZmNzNmYjM3OTA0ZDAwODU3OGUiLCJyb2xlIjoidXNlciIsImlhdCI6MTc5ODExOTQ3MiwiZXhwIjoxNzk4NzI0MjcyfQ.anzWJ9lREKS-PpwwY08ZU1_xOMdhZghJfHwvYBZ5QXs"
    },
    "message": "Logged in",
    "success": true
}


## customer login 

{
    "statusCode": 200,
    "data": {
        "user": {
            "_id": "6b2d20793fb37904d008578f",
            "name": "Test Customer",
            "email": "cust1@example.com",
            "role": "user",
            "isOwner": false,
            "ownerVerified": false,
            "commissionRate": 0.1,
            "avatar": null,
            "licenseStatus": "approved",
            "savedVehicles": [],
            "isActive": true,
            "createdAt": "2026-12-24T13:39:05.318Z",
            "updatedAt": "2026-12-24T13:40:06.455Z",
            "lastLoginAt": "2026-12-24T13:40:06.454Z"
        },
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2YjJkMjA3OTNmYjM3OTA0ZDAwODU3OGYiLCJyb2xlIjoidXNlciIsImlhdCI6MTc5ODExOTYwNiwiZXhwIjoxNzk4NzI0NDA2fQ.NI1tr00BSfvnNZwl5i3KyLq5-dex_Zo-LKZu-rbUpeI"
    },
    "message": "Logged in",
    "success": true
}

## vehicle creation 

{
    "statusCode": 201,
    "data": {
        "vehicle": {
            "owner": "6b2d1ff73fb37904d008578e",
            "title": "Honda Dio 2023",
            "brand": "Honda",
            "model": "Dio",
            "year": 2023,
            "category": "scooter",
            "fuelType": "petrol",
            "registrationNumber": "BA 12 PA 1234",
            "description": "Well-maintained scooter available for rent.",
            "specs": {
                "engineCC": 110,
                "mileageKmpl": 45
            },
            "pricing": {
                "perHour": 100,
                "perDay": 800,
                "perWeek": 5000
            },
            "deposit": 2000,
            "images": [],
            "pickupLocation": {
                "name": "Thamel",
                "district": "Kathmandu",
                "province": "Bagmati",
                "municipality": "Kathmandu Metropolitan City",
                "address": "Thamel, Kathmandu",
                "lat": 27.7154,
                "lng": 85.3123
            },
            "status": "pending",
            "ratingAvg": 0,
            "ratingCount": 0,
            "bookingCount": 0,
            "_id": "6b2d251895942b4caebbdcf5",
            "videos": [],
            "unavailableRanges": [],
            "createdAt": "2026-12-24T13:58:48.125Z",
            "updatedAt": "2026-12-24T13:58:48.125Z",
            "__v": 0
        }
    },
    "message": "Vehicle submitted for approval",
    "success": true
}

## searching vehicle
{
    "statusCode": 200,
    "data": {
        "vehicles": [
            {
                "specs": {
                    "engineCC": 110,
                    "mileageKmpl": 45
                },
                "pricing": {
                    "perHour": 100,
                    "perDay": 800,
                    "perWeek": 5000
                },
                "pickupLocation": {
                    "name": "Thamel",
                    "district": "Kathmandu",
                    "province": "Bagmati",
                    "municipality": "Kathmandu Metropolitan City",
                    "address": "Thamel, Kathmandu",
                    "lat": 27.7154,
                    "lng": 85.3123
                },
                "_id": "6b2d251895942b4caebbdcf5",
                "owner": "6b2d1ff73fb37904d008578e",
                "title": "Honda Dio 2023",
                "brand": "Honda",
                "model": "Dio",
                "year": 2023,
                "category": "scooter",
                "fuelType": "petrol",
                "registrationNumber": "BA 12 PA 1234",
                "description": "Well-maintained scooter available for rent.",
                "deposit": 2000,
                "images": [],
                "status": "pending",
                "ratingAvg": 0,
                "ratingCount": 0,
                "bookingCount": 0,
                "videos": [],
                "unavailableRanges": [],
                "createdAt": "2026-12-24T13:58:48.125Z",
                "updatedAt": "2026-12-24T13:58:48.125Z",
                "__v": 0
            }
        ]
    },
    "message": "Success",
    "success": true
}


## admin approval

{
    "statusCode": 200,
    "data": {
        "vehicle": {
            "specs": {
                "engineCC": 110,
                "mileageKmpl": 45
            },
            "pricing": {
                "perHour": 100,
                "perDay": 800,
                "perWeek": 5000
            },
            "pickupLocation": {
                "name": "Thamel",
                "district": "Kathmandu",
                "province": "Bagmati",
                "municipality": "Kathmandu Metropolitan City",
                "address": "Thamel, Kathmandu",
                "lat": 27.7154,
                "lng": 85.3123
            },
            "_id": "6b2d251895942b4caebbdcf5",
            "owner": "6b2d1ff73fb37904d008578e",
            "title": "Honda Dio 2023",
            "brand": "Honda",
            "model": "Dio",
            "year": 2023,
            "category": "scooter",
            "fuelType": "petrol",
            "registrationNumber": "BA 12 PA 1234",
            "description": "Well-maintained scooter available for rent.",
            "deposit": 2000,
            "images": [],
            "status": "approved",
            "ratingAvg": 0,
            "ratingCount": 0,
            "bookingCount": 0,
            "videos": [],
            "unavailableRanges": [],
            "createdAt": "2026-12-24T13:58:48.125Z",
            "updatedAt": "2026-12-24T14:04:01.202Z",
            "__v": 0
        }
    },
    "message": "Vehicle approved",
    "success": true
}

## request for booking
{
    "statusCode": 201,
    "data": {
        "booking": {
            "customer": "6b2d20793fb37904d008578f",
            "owner": "6b2d1ff73fb37904d008578e",
            "vehicle": "6b2d251895942b4caebbdcf5",
            "startDate": "2027-01-10T09:00:00.000Z",
            "endDate": "2027-01-12T09:00:00.000Z",
            "durationHours": 48,
            "durationDays": 2,
            "pickupLocation": {
                "name": "Thamel",
                "district": "Kathmandu",
                "province": "Bagmati",
                "municipality": "Kathmandu Metropolitan City",
                "address": "Thamel, Kathmandu",
                "lat": 27.7154,
                "lng": 85.3123
            },
            "pricingSnapshot": {
                "perHour": 100,
                "perDay": 800,
                "perWeek": 5000,
                "deposit": 2000
            },
            "costBreakdown": {
                "rentalCost": 1600,
                "deposit": 2000,
                "platformCommission": 160,
                "ownerPayout": 1440,
                "total": 3600
            },
            "status": "pending_payment",
            "licenseVerifiedAtBooking": true,
            "paymentMethod": "cash",
            "expiresAt": "2026-12-24T14:24:36.270Z",
            "_id": "6b2d27a095942b4caebbdcf8",
            "createdAt": "2026-12-24T14:09:36.275Z",
            "updatedAt": "2026-12-24T14:09:36.275Z",
            "__v": 0
        }
    },
    "message": "Booking created — pending owner confirmation",
    "success": true
}


## owner confirmation 

{
    "statusCode": 200,
    "data": {
        "booking": {
            "pickupLocation": {
                "name": "Thamel",
                "district": "Kathmandu",
                "province": "Bagmati",
                "municipality": "Kathmandu Metropolitan City",
                "address": "Thamel, Kathmandu",
                "lat": 27.7154,
                "lng": 85.3123
            },
            "pricingSnapshot": {
                "perHour": 100,
                "perDay": 800,
                "perWeek": 5000,
                "deposit": 2000
            },
            "costBreakdown": {
                "rentalCost": 1600,
                "deposit": 2000,
                "platformCommission": 160,
                "ownerPayout": 1440,
                "total": 3600
            },
            "_id": "6b2d27a095942b4caebbdcf8",
            "customer": "6b2d20793fb37904d008578f",
            "owner": "6b2d1ff73fb37904d008578e",
            "vehicle": "6b2d251895942b4caebbdcf5",
            "startDate": "2027-01-10T09:00:00.000Z",
            "endDate": "2027-01-12T09:00:00.000Z",
            "durationHours": 48,
            "durationDays": 2,
            "status": "confirmed",
            "licenseVerifiedAtBooking": true,
            "paymentMethod": "cash",
            "expiresAt": "2026-12-24T14:24:36.270Z",
            "createdAt": "2026-12-24T14:09:36.275Z",
            "updatedAt": "2026-12-24T14:18:09.828Z",
            "__v": 0,
            "acceptedAt": "2026-12-24T14:18:09.827Z"
        }
    },
    "message": "Booking confirmed",
    "success": true
}

## booking completed

{
    "statusCode": 200,
    "data": {
        "booking": {
            "pickupLocation": {
                "name": "Thamel",
                "district": "Kathmandu",
                "province": "Bagmati",
                "municipality": "Kathmandu Metropolitan City",
                "address": "Thamel, Kathmandu",
                "lat": 27.7154,
                "lng": 85.3123
            },
            "pricingSnapshot": {
                "perHour": 100,
                "perDay": 800,
                "perWeek": 5000,
                "deposit": 2000
            },
            "costBreakdown": {
                "rentalCost": 1600,
                "deposit": 2000,
                "platformCommission": 160,
                "ownerPayout": 1440,
                "total": 3600
            },
            "_id": "6b2d27a095942b4caebbdcf8",
            "customer": "6b2d20793fb37904d008578f",
            "owner": "6b2d1ff73fb37904d008578e",
            "vehicle": "6b2d251895942b4caebbdcf5",
            "startDate": "2027-01-10T09:00:00.000Z",
            "endDate": "2027-01-12T09:00:00.000Z",
            "durationHours": 48,
            "durationDays": 2,
            "status": "completed",
            "licenseVerifiedAtBooking": true,
            "paymentMethod": "cash",
            "expiresAt": "2026-12-24T14:24:36.270Z",
            "createdAt": "2026-12-24T14:09:36.275Z",
            "updatedAt": "2026-12-24T14:21:07.159Z",
            "__v": 0,
            "acceptedAt": "2026-12-24T14:18:09.827Z",
            "startedAt": "2026-12-24T14:20:08.197Z",
            "completedAt": "2026-12-24T14:21:07.158Z"
        }
    },
    "message": "Booking completed",
    "success": true
}

## creating reviews
{
    "statusCode": 201,
    "data": {
        "review": {
            "booking": "6b2d27a095942b4caebbdcf8",
            "vehicle": "6b2d251895942b4caebbdcf5",
            "customer": "6b2d20793fb37904d008578f",
            "rating": 5,
            "comment": "Excellent vehicle and service.",
            "_id": "6b2d2aab95942b4caebbdcf9",
            "createdAt": "2026-12-24T14:22:35.098Z",
            "updatedAt": "2026-12-24T14:22:35.098Z",
            "__v": 0
        }
    },
    "message": "Review submitted",
    "success": true
}

## admin stats
{
    "statusCode": 200,
    "data": {
        "users": 4,
        "owners": 1,
        "vehicles": 1,
        "pendingVehicles": 0,
        "bookings": 1,
        "activeBookings": 0,
        "completedBookings": 1,
        "platformRevenue": 160,
        "monthly": [
            {
                "_id": "2026-12",
                "bookings": 1,
                "revenue": 160
            }
        ]
    },
    "message": "Success",
    "success": true
}

## submitting license

{
    "statusCode": 201,
    "data": {
        "license": {
            "front": {
                "url": "https://res.cloudinary.com/college-buddy/image/upload/v1798123341/hamroRentals/licenses/6b2d2c4295942b4caebbdcfa/wdhfs8hjkemftdfrqxlp.jpg",
                "publicId": "hamroRentals/licenses/6b2d2c4295942b4caebbdcfa/wdhfs8hjkemftdfrqxlp"
            },
            "back": null,
            "_id": "6b2d2f4e5c955c00ebeda30a",
            "user": "6b2d2c4295942b4caebbdcfa",
            "__v": 0,
            "category": "A",
            "createdAt": "2026-12-24T14:42:22.471Z",
            "expiryDate": "2030-12-31T00:00:00.000Z",
            "licenseNumber": "12-345-67890",
            "status": "pending",
            "updatedAt": "2026-12-24T14:42:22.471Z"
        }
    },
    "message": "License submitted for review",
    "success": true
}



## admin login 

admin@hamrorentals.com
Admin1@07s

## shop login

bike1@gmail.com
Bike@07s



## customer login
testuser2@gmail.com
Test2@07s