import React, {type FormEvent, useCallback, useState} from 'react';
import Navbar from "~/components/Navbar";
import FileUploader from "~/components/FileUploader";

const Upload = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusText, setStatusText] = useState('');
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget.closest("form");
        if (!form) return;
        const formData = new FormData(form);
        const companyName = formData.get("companyName");
        const jobTitle = formData.get("job-title");
        const jobDescription = formData.get("job-description");

        console.log({
            companyName,jobTitle,jobDescription, file
        })
    }
    const [file ,setFile] = useState<File | null>(null);
    const handleFileSelect = (files: File | null) => {
        setFile(file)
    }
    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover bg-center min-h-screen flex flex-col">
            <Navbar/>

            <section className="flex flex-1 items-center justify-center px-8">
                <div className="page-heading text-center py-16 max-w-2xl">
                    <h1 className="text-4xl mb-4">Smart feedback for your dream job</h1>

                    {isProcessing? (
                        <>
                            <h2 className="text-lg mb-4">{statusText}</h2>
                            <img src="/images/resume-scan.gif" className="w-full" alt="Scanning resume"/>
                        </>
                    ) : (
                        <h2 className="text-lg mb-8">Drop your resume for an ATS score and improvement tips.</h2>
                    )}

                    {!isProcessing && (
                        <form
                            id="upload-form"
                            onSubmit={handleSubmit}
                            className="flex flex-col gap-4 mt-8 text-left"
                        >
                            <div className="form-div">
                                <label htmlFor="company-name">Company Name</label>
                                <input
                                    type="text"
                                    name="company-name"
                                    placeholder="Company Name"
                                    id="company-name"
                                    className="border rounded p-2 w-full"
                                />
                            </div>

                            <div className="form-div">
                                <label htmlFor="job-title">Job Title</label>
                                <input
                                    type="text"
                                    name="job-title"
                                    placeholder="Job Title"
                                    id="job-title"
                                    className="border rounded p-2 w-full"
                                />
                            </div>

                            <div className="form-div">
                                <label htmlFor="job-description">Job Description</label>
                                <textarea
                                    rows={5}
                                    name="job-description"
                                    placeholder="Job Description"
                                    id="job-description"
                                    className="border rounded p-2 w-full"
                                />
                            </div>

                            <div className="form-div">
                                <label htmlFor="upload">Upload Resume</label>
                                <FileUploader onFileSelect={handleFileSelect}/>

                                <button className="primary-button mt-4" type="submit">
                                    Analyze Resume
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </section>
        </main>
    );
}

export default Upload;