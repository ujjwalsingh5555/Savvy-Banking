import type { Request, Response } from "express";
import Document from "../models/document.js";
export async function createDocument(req: Request, res: Response)
{
    try {

        // STEP 1: Get data from request body
        const body = req.body ?? {};
        const documentName = body.documentName;
        const isRequired = body.isRequired;
        const isActive = body.isActive;
        // STEP 2: Validate document name
        if (typeof documentName !== "string" || !documentName.trim()) 
            {
            res.status(400).json({
                success: false,
                message: "Document name is required"
            });

            return;
        }
        // STEP 4: Validate isRequired
        if (isRequired !== undefined) {
            if (typeof isRequired !== "boolean") {
                res.status(400).json({
                    success: false,
                    message: "isRequired must be true or false"
                });
                return;
            }
        }

        // STEP 5: Validate isActive
        if (isActive !== undefined) {

            if (typeof isActive !== "boolean") {

                res.status(400).json({
                    success: false,
                    message: "isActive must be true or false"
                });

                return;
            }
        }
        // STEP 6: Check duplicate document
        const existingDocument = await Document.findOne({
            documentName: documentName.trim()
        });
        if (existingDocument) {
            res.status(409).json({
                success: false,
                message: "Document already exists"
            });
            return;
        }
        // STEP 7: Create new document
        const document = await Document.create({
            documentName: documentName.trim(),
            isRequired: isRequired,
            isActive: isActive
        });
        // STEP 8: Return success response
        res.status(201).json({
            success: true,
            message: "Document created successfully",
            data: document
        });

    } catch (error) 
    {
        res.status(500).json({
            success: false,
            message: "Unable to create document"
        });
    }
}


export async function getDocument(req: Request, res: Response) {
    try {
        // STEP 1: Fetch all documents from database
        const documents = await Document.find()
            .sort({ uploadedAt: -1 });

        // STEP 2: Check if documents are available
        if (documents.length === 0) {
            res.status(200).json({
                success: true,
                message: "No documents found",
                total: 0,
                data: []
            });
            return;
        }
        // STEP 3: Return all documents
        res.status(200).json({
            success: true,
            message: "Documents fetched successfully",
            total: documents.length,
            data: documents
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch documents"
        });

    }

}