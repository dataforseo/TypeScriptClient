import { PodcastsElement, IPodcastsElement } from "./PodcastsElement";

/** @deprecated */

export interface IPodcastsSerpElementItem   {
        
        /** group rank in SERP position within a group of elements with identical type values; positions of elements with different type values are omitted from rank_group; always equals 0 for desktop */
        rank_group?: number | undefined
        
        /** absolute rank in SERP absolute position among all the elements in SERP always equals 0 for desktop */
        rank_absolute?: number | undefined
        
        /** contains arrays of elements available in the list */
        items?: PodcastsElement[] | undefined

    [key: string]: any;

    }

/** @deprecated */
export class PodcastsSerpElementItem  implements IPodcastsSerpElementItem {

    
    /** group rank in SERP position within a group of elements with identical type values; positions of elements with different type values are omitted from rank_group; always equals 0 for desktop */

    rank_group?: number | undefined;

    
    /** absolute rank in SERP absolute position among all the elements in SERP always equals 0 for desktop */

    rank_absolute?: number | undefined;

    
    /** contains arrays of elements available in the list */

    items?: PodcastsElement[] | undefined;

    [key: string]: any;


    constructor(data?: IPodcastsSerpElementItem) {

    if (data) {
        for (var property in data) {
            if (data.hasOwnProperty(property))
                (<any>this)[property] = (<any>data)[property];
        }
    }

    }

    init(data?: any) {
        if (data) {
            for (var property in data) {
                if (data.hasOwnProperty(property))
                    this[property] = data[property];
            }
            this.rank_group = data["rank_group"];
            this.rank_absolute = data["rank_absolute"];
            if (Array.isArray(data["items"])) {
                this.items = [];
                for (let item of data["items"]) {
                    this.items.push(PodcastsElement.fromJS(item));
                }
            }
        }
    }

    static fromJS(data: any): PodcastsSerpElementItem {
        data = typeof data === 'object' ? data : {};


        let result = new PodcastsSerpElementItem();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["rank_group"] = this.rank_group;
        data["rank_absolute"] = this.rank_absolute;
        data["items"] = null;
        if (Array.isArray(this.items)) {
            data["items"] = [];
            for (let item of this.items) {
                if (item && typeof item.toJSON === "function") {
                    data["items"].push(item?.toJSON());
                }
            }
        }
        return data;
    }
}