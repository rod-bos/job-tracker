import prisma from '../prisma';
import { Request, Response } from 'express';

 

async function getApplications (req: Request, res: Response) {
    try {
        const applications = await prisma.application.findMany()        
        return res.json(applications)
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Failed to fetch applications' });
    };

}

async function getApplicationById (req: Request, res: Response) {
    try {
        const id = parseInt(req.params.id as string);
        const application = await prisma.application.findUnique({where: {id: id}});    
        if (application) return res.json(application)
        else return res.status(404).json({ error: 'Application not found' });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Failed to fetch application' });
    };

}

async function createApplication (req: Request, res: Response) {
    try {
        const application = await prisma.application.create({
            data: {
                    jobTitle: req.body.jobTitle,
                    companyName: req.body.companyName, 
                    status: req.body.status,      
                    jobUrl: req.body.jobUrl,
                    notes: req.body.notes                                       
            }
        })
        return res.status(201).json({application: application});
    }   
    catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Failed to create application' });
    };

}

async function updateApplication (req: Request, res: Response) {
    try {
        const id = parseInt(req.params.id as string);
        const application = await prisma.application.update({
            where: {
                id: id
            },
            data: {
                jobTitle: req.body.jobTitle,
                companyName: req.body.companyName, 
                status: req.body.status,      
                jobUrl: req.body.jobUrl,
                notes: req.body.notes                
            }
        })
        return res.status(200).json(application)
    }
    catch (error)  {
        console.error(error);
        return res.status(500).json({error: 'Failed to update application'})
    }

}

async function deleteApplication (req: Request, res: Response) {
    try {
        const id = parseInt(req.params.id as string);
        await prisma.application.delete({
            where: {
                id: id
            }
        })
        return res.status(204).send();
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({error: 'Failed to delete application' })
    }
}

async function getStats(req: Request, res: Response) {

    try {
        const [applications, applicationsPerStatus] = await Promise.all([prisma.application.findMany(), prisma.application.groupBy({
            by: ['status'],
            _count: {
                status: true
            }
        })])
        return res.status(200).json({applications, applicationsPerStatus});
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({error: "Failed to fetch applications stats"})
    }
}

export {getApplications, getApplicationById, createApplication, updateApplication, deleteApplication, getStats};