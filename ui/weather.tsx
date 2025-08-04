


interface Portfolio {
    name: string;
    portfolio_id: string;
    orgs: Record<string, Org>;
    tools: Record<string, Tool>;
}

interface Org {
    name: string;
    org_id: string;
    tools: string[];
}

interface Tool {
    name: string;
    handle: string;
}

export default function Weather({ portfolio, org, tool, section, tree, query }: {
    portfolio: string;
    org: string;
    tool: string;
    section?: string;
    tree?: { portfolios: Record<string, Portfolio> };
    query?: Record<string, string>;
}) {

    console.log('Weather > Section:', section)

    return (
        <div className="flex min-h-screen w-full flex-col bg-muted/40">

            <div className="flex flex-col sm:gap-2 sm:pl-2">
                {section === 'weather_time' && <WeatherTime />}
            </div>
        </div>

    )
}


