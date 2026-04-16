export declare class HeroesController {
    getHeroes(): {
        id: string;
        title: string;
        subtitle: string;
        description: string;
        image: string;
    }[];
    getInspirations(): {
        id: string;
        titleLine: string;
        nameLine: string;
        details: string;
        image: string;
    }[];
    getDetail(id: string): any;
}
