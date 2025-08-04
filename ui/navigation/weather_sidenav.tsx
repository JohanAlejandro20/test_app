import {
    Bot,
    Cloud,
} from "lucide-react"

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useState } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ToolMenuProps {
    portfolio: string;
    org: string;
    tool: string;
    section: string;
    onNavigate: (path: string) => void;
}

export default function ArbitiumSheetNav({ portfolio, org, tool, section, onNavigate }: ToolMenuProps) {

    return (


        <nav
            className={
                (!org || org == 'settings')
                    ? 'hidden'
                    : 'flex flex-col items-center gap-1 px-1 sm:py-4'
            }
        >
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <div className="hidden flex items-center flex-col">
                            <button
                                onClick={() => onNavigate(`/${portfolio}/${org}/weather/weather-time`)}
                                className={
                                    section === 'weather-time'
                                        ? 'group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-gray-200 text-lg font-semibold text-muted-foreground md:h-12 md:w-12 md:text-base'
                                        : 'flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8'
                                }
                            >
                                <Cloud color="#19baf0" className="h-5 w-5" />
                                <span className="sr-only">Weather</span>
                            </button>
                            <span className="text-xxs ">Weather</span>
                        </div>
                    </TooltipTrigger>
                    <TooltipContent side="right">Weather</TooltipContent>
                </Tooltip>
            </TooltipProvider>

        </nav>
 

    )

}
