import mongoose from "mongoose";

// ==============================================
// LOAN APPLICATION MODEL
// ==============================================

const loanApplicationSchema = new Schema(
    {

        // ======================================
        // 1. APPLICATION INFORMATION
        // ======================================
        applicationNo: {
            type: String,
            trim: true,
            uppercase: true,
            unique: true,
            sparse: true
        },
        // ======================================
        // 2. CUSTOMER DETAILS
        // ======================================

        customerDetails: {
            customerName: {type: String,trim: true},
            fatherOrHusbandName: {type: String,trim: true},
            dateOfBirth: {type: Date},
            gender: {
                type: String,
                enum: [
                    "MALE",
                    "FEMALE",
                    "OTHER"
                ]
            },

            mobileNumber: {
                type: String,
                trim: true,
                match: /^[6-9][0-9]{9}$/
            },

            occupation: {
                type: String,
                trim: true
            },

            monthlyIncome: {
                type: Number,
                min: 0
            }

        },


        // ======================================
        // 3. ADDRESS DETAILS
        // ======================================

        addressDetails: {

            address: {
                type: String,
                trim: true
            },

            district: {
                type: String,
                trim: true
            },

            state: {
                type: String,
                trim: true
            },

            pinCode: {
                type: String,
                match: /^[1-9][0-9]{5}$/
            },

            latitude: {
                type: Number,
                min: -90,
                max: 90
            },

            longitude: {
                type: Number,
                min: -180,
                max: 180
            }

        },


        // ======================================
        // 4. BUSINESS DETAILS
        // ======================================

        businessDetails: {

            businessName: {
                type: String,
                trim: true
            },

            businessType: {
                type: String,
                trim: true
            },

            businessAddress: {
                type: String,
                trim: true
            },

            latitude: {
                type: Number,
                min: -90,
                max: 90
            },

            longitude: {
                type: Number,
                min: -180,
                max: 180
            }

        },


        // ======================================
        // 5. LOAN DETAILS
        // ======================================

        loanDetails: {

            branchId: {
                type: Schema.Types.ObjectId,
                ref: "Branch"
            },

            loanOfficerId: {
                type: Schema.Types.ObjectId,
                ref: "User"
            },

            loanProductId: {
                type: Schema.Types.ObjectId,
                ref: "LoanProduct"
            },

            loanAmount: {
                type: Number,
                min: 1
            },

            tenureMonths: {
                type: Number,
                min: 1,
                validate: {
                    validator: Number.isInteger,
                    message: "Tenure must be a whole number"
                }
            },

            repaymentFrequency: {
                type: String,
                enum: [
                    "DAILY",
                    "WEEKLY",
                    "FORTNIGHTLY",
                    "MONTHLY"
                ]
            },

            loanPurpose: {
                type: String,
                trim: true
            }

        },


        // ======================================
        // 6. WITNESS DETAILS
        // ======================================

        witnessDetails: {

            witnessName: {
                type: String,
                trim: true
            },

            relationship: {
                type: String,
                trim: true
            },

            mobileNumber: {
                type: String,
                match: /^[6-9][0-9]{9}$/
            }

        },


        // ======================================
        // 7. DOCUMENTS AND KYC
        // ======================================

        documents: {

            customerPhoto: {
                type: documentSchema
            },

            aadhaarFront: {
                type: documentSchema
            },

            aadhaarBack: {
                type: documentSchema
            },

            panCard: {
                type: documentSchema
            },

            cheque1: {
                type: documentSchema
            },

            cheque2: {
                type: documentSchema
            },

            cheque3: {
                type: documentSchema
            },

            houseOrShopPhoto: {
                type: documentSchema
            },

            witnessPhoto: {
                type: documentSchema
            },

            signedAgreement: {
                type: documentSchema
            }

        },


        // ======================================
        // 8. VIDEO VERIFICATION
        // ======================================

        videoVerification: {

            declarationVideo: {
                type: documentSchema
            },

            consentCaptured: {
                type: Boolean,
                default: false
            },

            consentAt: {
                type: Date
            },

            isVerified: {
                type: Boolean,
                default: false
            },

            verifiedBy: {
                type: Schema.Types.ObjectId,
                ref: "User"
            },

            verifiedAt: {
                type: Date
            },

            verificationRemarks: {
                type: String,
                trim: true
            }

        },


        // ======================================
        // 9. LOAN SUMMARY
        // ======================================

        loanSummary: {
            interestRate: {type: Number,min: 0},
            interestType: {type: String,
                enum: ["FLAT","REDUCING_BALANCE"]
            },
            processingFeePercentage: {type: Number,min: 0,max: 100},
            processingFeeAmount: {type: Number,min: 0},
            totalInterestAmount: {type: Number,min: 0},
            netDisbursementAmount: {type: Number,min: 0},
            totalRepayableAmount: {type: Number,min: 0},
            installmentAmount: {
                type: Number,
                min: 0
            },

            totalInstallments: {
                type: Number,
                min: 1
            }

        },


        // ======================================
        // 10. APPLICATION STATUS
        // ======================================

        status: {
            type: String,
            enum: [
                "DRAFT",
                "PENDING_APPROVAL",
                "APPROVED",
                "REJECTED"
            ],
            default: "DRAFT"
        },


        // ======================================
        // 11. APPROVAL INFORMATION
        // ======================================

        approvedBy: {
            type: Schema.Types.ObjectId,
            ref: "User"
        },

        approvedAt: {
            type: Date
        },

        approvalRemarks: {
            type: String,
            trim: true
        },


        // ======================================
        // 12. REJECTION INFORMATION
        // ======================================

        rejectedBy: {
            type: Schema.Types.ObjectId,
            ref: "User"
        },

        rejectedAt: {
            type: Date
        },

        rejectionReason: {
            type: String,
            trim: true
        },


        // ======================================
        // 13. AUDIT INFORMATION
        // ======================================

        createdBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        updatedBy: {
            type: Schema.Types.ObjectId,
            ref: "User"
        },

        submittedAt: {
            type: Date
        },

        isActive: {
            type: Boolean,
            default: true
        }

    },

    {
        timestamps: true,
        versionKey: false
    }

);

// ==============================================
// EXPORT MODEL
// ==============================================

const LoanApplication = mongoose.model("LoanApplication",loanApplicationSchema);

export default LoanApplication;