# ZenClass MongoDB Queries Task

This task contains MongoDB queries for the ZenClass database, written in JavaScript and executed using `mongosh`.

## Folder Structure
ZenClass_Task/
├─ dumps/                  # Full database export (binary backup, all         
│                             collections)
├─ exports/                # JSON or CSV export for sharing / reporting
│
├─queries/ # Contains all query scripts
         ├─ queries.js # Main MongoDB queries file
│
├─README.md # This documentation

## Database & Collections

* Database: `Zenclass`
* Collections:
  * `topics`        : Topics taught (`_id`, `topic_name`, `date`)
  * `tasks`         : Tasks assigned (`_id`, `user_id`, `task_name`, `date`, `submitted`)
  * `company_drives`: Company drives (`_id`, `company_name`, `date`, `students_appeared`)
  * `users`         : User info (`_id`, `name`, `email`, `mentor_id`)
  * `mentors`       : Mentor info (`_id`, `name`, `mentee_count`)
  * `codekata`      : Coding problems solved (`_id`, `problems_solved`)

## How to Run

1. Open terminal/PowerShell.
2. Navigate to project folder:
   cd <your_project_directory>
3. Run queries using:
   mongosh Zenclass queries/queries.js

## Queries Overview

1. **Topics taught in October**  
*Purpose:* List all topics taught in October.  
*Keywords:* `$gte`, `$lte`  

2. **Tasks given in October**  
*Purpose:* Show tasks assigned and submitted in October.  
*Keywords:* `$gte`, `$lte`  

3. **Company drives between 15-Oct and 31-Oct**  
*Purpose:* Track company drives in this period.  
*Keywords:* `$gte`, `$lte`  

4. **Company drives with appeared students**  
*Purpose:* Show students’ details who appeared in each drive.  
*Keywords:* `$lookup`, `$match`  

5. **Number of problems solved per user in CodeKata**  
*Purpose:* Track coding progress.  
*Keywords:* `$group`, `$sum`  

6. **Mentors with more than 15 mentees**  
*Purpose:* Identify mentors with large mentee count.  
*Keywords:* `$gt`  

7. **Number of users absent and tasks not submitted**  
*Purpose:* Check attendance and task completion.  
*Keywords:* `$match`, `$count`  

## Summary

All queries are in `queries.js` and executed with `mongosh`. The project demonstrates how to retrieve, aggregate, and join data in MongoDB for real-world scenarios including topics, tasks, company drives, student details, coding progress, and mentor info.
