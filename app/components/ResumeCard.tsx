import {Link} from "react-router";
import ScoreCircle from "~/components/ScoreCircle";
import {useEffect, useState} from "react";

const ResumeCard = ({
                        resume: { id, companyName, jobTitle, feedback, imagePath },
                    }: { resume: Resume }) => {
    return (
        <Link
            to={`/resume/${id}`}
            className="flex flex-col rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md overflow-hidden transition-transform hover:scale-[1.02] hover:z-10 duration-200"
        >
            {/* Header */}
            <div className="p-3 flex items-start justify-between">
                <div className="flex flex-col gap-0.5">
                    <h2 className="text-base font-semibold text-gray-900 break-words">{companyName}</h2>
                    <h3 className="text-xs text-gray-500 break-words">{jobTitle}</h3>
                </div>
                <ScoreCircle score={feedback.overallScore} />
            </div>

            {/* Image */}
            <div className="w-full h-full aspect-[5/4]">
                <img
                    src={imagePath}
                    alt="resume"
                    className="w-full h-[350px] max-sm:h-[200px] px-4 object-cover object-top"
                />
            </div>
        </Link>
    );
};

export default ResumeCard;
