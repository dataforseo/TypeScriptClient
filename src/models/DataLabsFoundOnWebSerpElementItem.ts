import { FoundOnWebElement, IFoundOnWebElement } from "./FoundOnWebElement";

/** @deprecated */

export interface IDataLabsFoundOnWebSerpElementItem   {
        
        /** title of the result in SERP */
        title?: string | undefined
        
        /** search queries related to the elment */
        related_searches?: string[] | undefined
        
        /** historical SERPs and related data found in the database */
        items?: FoundOnWebElement[] | undefined

    [key: string]: any;

    }

/** @deprecated */
export class DataLabsFoundOnWebSerpElementItem  implements IDataLabsFoundOnWebSerpElementItem {

    
    /** title of the result in SERP */

    title?: string | undefined;

    
    /** search queries related to the elment */

    related_searches?: string[] | undefined;

    
    /** historical SERPs and related data found in the database */

    items?: FoundOnWebElement[] | undefined;

    [key: string]: any;


    constructor(data?: IDataLabsFoundOnWebSerpElementItem) {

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
            this.title = data["title"];
            this.related_searches = data["related_searches"];
            if (Array.isArray(data["items"])) {
                this.items = [];
                for (let item of data["items"]) {
                    this.items.push(FoundOnWebElement.fromJS(item));
                }
            }
        }
    }

    static fromJS(data: any): DataLabsFoundOnWebSerpElementItem {
        data = typeof data === 'object' ? data : {};


        let result = new DataLabsFoundOnWebSerpElementItem();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["title"] = this.title;
        data["related_searches"] = this.related_searches;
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