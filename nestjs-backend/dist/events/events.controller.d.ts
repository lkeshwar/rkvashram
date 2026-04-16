export declare class EventsController {
    getEvents(): {
        id: string;
        title: string;
        date: string;
        day: string;
        month: string;
        time: string;
        location: string;
        description: string;
        image: string;
        details: string[];
        highlights: string[];
    }[];
    getEvent(id: string): {
        id: string;
        title: string;
        date: string;
        day: string;
        month: string;
        time: string;
        location: string;
        description: string;
        image: string;
        details: string[];
        highlights: string[];
    };
}
