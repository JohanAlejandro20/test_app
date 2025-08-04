import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import { useState, useEffect } from 'react';
import DialogPost from "@/components/tank/dialog-post"

interface Blueprint {
    label: string;
    // Add other properties as needed
    [key: string]: any; // This allows for additional dynamic properties if necessary
}


const raw_blueprint = {
    "_id": "5e834ed5-d532-4852-a20f-290192019ab23",
    "added": "2025-02-06T09:22:46.229773",
    "blueprint_origin": "",
    "description": "Onboarding for Weather",
    "fields": [
        {
            "cardinality": "single",
            "default": "16",
            "hint": "How often should the agent run an operational cycle?",
            "label": "Refresh Rate (minutes)",
            "layer": "0",
            "multilingual": false,
            "name": "refresh_rate",
            "order": "6",
            "required": false,
            "semantic": "hs:refresh",
            "type": "string",
            "widget": "text"
        }
    ],
    "handle": "irma",
    "irn": "irn:blueprint:irma:maker_onboardings",
    "label": "Maker Onboardings",
    "license": "CC BY",
    "name": "maker_onboardings",
    "public": true,
    "singleton": false,
    "status": "final",
    "uri": "https://tank7075.helloirma.com/_blueprint/irma/maker_onboardings/1.0.1",
    "version": "0.0.1"
}

const refreshAction = () => {

};


export default function WeatherOnboarding() {
    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Weather</CardTitle>
                    <CardDescription>
                        This app will show the weather in a given city.
                    </CardDescription>
                    </CardHeader>

                    <CardContent className="flex flex-col gap-3">

                        <div className="flex flex-row gap-3 text-xs text-muted-foreground">
                            <div>This will install the Weather App in an existing portfolio </div>
                            <DialogPost
                                refreshUp={refreshAction}
                                blueprint={raw_blueprint}
                                title={`Activate your portfolio`}
                                instructions="Please fill the following fields:"
                                path={`${import.meta.env.VITE_API_URL}/_schd/run/schd/schd_onboardings`}
                                method='POST'
                                buttontext='Install'
                            />
                        </div>
                    </CardContent>
            </Card>
        </>
    )
}

