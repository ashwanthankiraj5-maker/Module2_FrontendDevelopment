import { Component } from '@angular/core';
@Component({selector:'app-course-list',templateUrl:'./course-list.component.html',styleUrls:['./course-list.component.css']})
export class CourseListComponent{
searchTerm='';
courses=[
{name:'Database Systems',code:'CS301',credits:4,grade:'A'},
{name:'Operating Systems',code:'CS302',credits:3,grade:'A+'},
{name:'Computer Networks',code:'CS303',credits:4,grade:'B+'},
{name:'Web Development',code:'CS304',credits:3,grade:'A'},
{name:'Cloud Computing',code:'CS305',credits:4,grade:'O'}];
get filteredCourses(){return this.courses.filter(c=>c.name.toLowerCase().includes(this.searchTerm.toLowerCase()));}
}