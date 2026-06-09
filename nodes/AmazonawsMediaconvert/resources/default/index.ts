import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Associate Certificate",
					"value": "Associate Certificate",
					"action": "Associate Certificate",
					"description": "Associates an AWS Certificate Manager (ACM) Amazon Resource Name (ARN) with AWS Elemental MediaConvert.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2017-08-29/certificates"
						}
					}
				},
				{
					"name": "Cancel Job",
					"value": "Cancel Job",
					"action": "Cancel Job",
					"description": "Permanently cancel a job. Once you have canceled a job, you can't start it again.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2017-08-29/jobs/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Job",
					"value": "Get Job",
					"action": "Get Job",
					"description": "Retrieve the JSON for a specific completed transcoding job.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2017-08-29/jobs/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Create Job",
					"value": "Create Job",
					"action": "Create Job",
					"description": "Create a new transcoding job. For information about jobs and job settings, see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2017-08-29/jobs"
						}
					}
				},
				{
					"name": "List Jobs",
					"value": "List Jobs",
					"action": "List Jobs",
					"description": "Retrieve a JSON array of up to twenty of your most recently created jobs. This array includes in-process, completed, and errored jobs. This will return the jobs themselves, not just a list of the jobs. To retrieve the twenty next most recent jobs, use the nextToken string returned with the array.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2017-08-29/jobs"
						}
					}
				},
				{
					"name": "Create Job Template",
					"value": "Create Job Template",
					"action": "Create Job Template",
					"description": "Create a new job template. For information about job templates see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2017-08-29/jobTemplates"
						}
					}
				},
				{
					"name": "List Job Templates",
					"value": "List Job Templates",
					"action": "List Job Templates",
					"description": "Retrieve a JSON array of up to twenty of your job templates. This will return the templates themselves, not just a list of them. To retrieve the next twenty templates, use the nextToken string returned with the array",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2017-08-29/jobTemplates"
						}
					}
				},
				{
					"name": "Create Preset",
					"value": "Create Preset",
					"action": "Create Preset",
					"description": "Create a new preset. For information about job templates see the User Guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2017-08-29/presets"
						}
					}
				},
				{
					"name": "List Presets",
					"value": "List Presets",
					"action": "List Presets",
					"description": "Retrieve a JSON array of up to twenty of your presets. This will return the presets themselves, not just a list of them. To retrieve the next twenty presets, use the nextToken string returned with the array.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2017-08-29/presets"
						}
					}
				},
				{
					"name": "Create Queue",
					"value": "Create Queue",
					"action": "Create Queue",
					"description": "Create a new transcoding queue. For information about queues, see Working With Queues in the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/working-with-queues.html",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2017-08-29/queues"
						}
					}
				},
				{
					"name": "List Queues",
					"value": "List Queues",
					"action": "List Queues",
					"description": "Retrieve a JSON array of up to twenty of your queues. This will return the queues themselves, not just a list of them. To retrieve the next twenty queues, use the nextToken string returned with the array.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2017-08-29/queues"
						}
					}
				},
				{
					"name": "Delete Job Template",
					"value": "Delete Job Template",
					"action": "Delete Job Template",
					"description": "Permanently delete a job template you have created.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2017-08-29/jobTemplates/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Get Job Template",
					"value": "Get Job Template",
					"action": "Get Job Template",
					"description": "Retrieve the JSON for a specific job template.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2017-08-29/jobTemplates/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Update Job Template",
					"value": "Update Job Template",
					"action": "Update Job Template",
					"description": "Modify one of your existing job templates.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/2017-08-29/jobTemplates/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Delete Policy",
					"value": "Delete Policy",
					"action": "Delete Policy",
					"description": "Permanently delete a policy that you created.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2017-08-29/policy"
						}
					}
				},
				{
					"name": "Get Policy",
					"value": "Get Policy",
					"action": "Get Policy",
					"description": "Retrieve the JSON for your policy.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2017-08-29/policy"
						}
					}
				},
				{
					"name": "Put Policy",
					"value": "Put Policy",
					"action": "Put Policy",
					"description": "Create or change your policy. For more information about policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/2017-08-29/policy"
						}
					}
				},
				{
					"name": "Delete Preset",
					"value": "Delete Preset",
					"action": "Delete Preset",
					"description": "Permanently delete a preset you have created.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2017-08-29/presets/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Get Preset",
					"value": "Get Preset",
					"action": "Get Preset",
					"description": "Retrieve the JSON for a specific preset.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2017-08-29/presets/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Update Preset",
					"value": "Update Preset",
					"action": "Update Preset",
					"description": "Modify one of your existing presets.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/2017-08-29/presets/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Delete Queue",
					"value": "Delete Queue",
					"action": "Delete Queue",
					"description": "Permanently delete a queue you have created.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2017-08-29/queues/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Get Queue",
					"value": "Get Queue",
					"action": "Get Queue",
					"description": "Retrieve the JSON for a specific queue.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2017-08-29/queues/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Update Queue",
					"value": "Update Queue",
					"action": "Update Queue",
					"description": "Modify one of your existing queues.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/2017-08-29/queues/{{$parameter[\"name\"]}}"
						}
					}
				},
				{
					"name": "Describe Endpoints",
					"value": "Describe Endpoints",
					"action": "Describe Endpoints",
					"description": "Send an request with an empty body to the regional API endpoint to get your account API endpoint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2017-08-29/endpoints"
						}
					}
				},
				{
					"name": "Disassociate Certificate",
					"value": "Disassociate Certificate",
					"action": "Disassociate Certificate",
					"description": "Removes an association between the Amazon Resource Name (ARN) of an AWS Certificate Manager (ACM) certificate and an AWS Elemental MediaConvert resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/2017-08-29/certificates/{{$parameter[\"arn\"]}}"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Retrieve the tags for a MediaConvert resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/2017-08-29/tags/{{$parameter[\"arn\"]}}"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Remove tags from a MediaConvert queue, preset, or job template. For information about tagging, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/tagging-resources.html",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/2017-08-29/tags/{{$parameter[\"arn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Add tags to a MediaConvert queue, preset, or job template. For information about tagging, see the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/tagging-resources.html",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/2017-08-29/tags"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /2017-08-29/certificates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Certificate"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The ARN of the ACM certificate that you want to associate with your MediaConvert resource.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Certificate"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2017-08-29/jobs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The Job ID of the job to be cancelled.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Job"
					]
				}
			}
		},
		{
			"displayName": "GET /2017-08-29/jobs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "the job ID of the job.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job"
					]
				}
			}
		},
		{
			"displayName": "POST /2017-08-29/jobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Acceleration Settings",
			"name": "accelerationSettings",
			"type": "json",
			"default": "{}",
			"description": "Accelerated transcoding can significantly speed up jobs with long, visually complex content.",
			"routing": {
				"send": {
					"property": "accelerationSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Billing Tags Source",
			"name": "billingTagsSource",
			"type": "options",
			"default": "QUEUE",
			"description": "The tag type that AWS Billing and Cost Management will use to sort your AWS Elemental MediaConvert costs on any billing report that you set up.",
			"options": [
				{
					"name": "QUEUE",
					"value": "QUEUE"
				},
				{
					"name": "PRESET",
					"value": "PRESET"
				},
				{
					"name": "JOB TEMPLATE",
					"value": "JOB_TEMPLATE"
				},
				{
					"name": "JOB",
					"value": "JOB"
				}
			],
			"routing": {
				"send": {
					"property": "billingTagsSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Client Request Token",
			"name": "clientRequestToken",
			"type": "string",
			"default": "",
			"description": "Prevent duplicate jobs from being created and ensure idempotency for your requests. A client request token can be any string that includes up to 64 ASCII characters. If you reuse a client request token within one minute of a successful request, the API returns the job details of the original request instead. For more information see https://docs.aws.amazon.com/mediaconvert/latest/apireference/idempotency.html.",
			"routing": {
				"send": {
					"property": "clientRequestToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Hop Destinations",
			"name": "hopDestinations",
			"type": "json",
			"default": "[\n  {\n    \"Queue\": {},\n    \"WaitMinutes\": {}\n  }\n]",
			"description": "Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.",
			"routing": {
				"send": {
					"property": "hopDestinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Job Template",
			"name": "jobTemplate",
			"type": "string",
			"default": "",
			"description": "Optional. When you create a job, you can either specify a job template or specify the transcoding settings individually.",
			"routing": {
				"send": {
					"property": "jobTemplate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Priority",
			"name": "priority",
			"type": "number",
			"default": 0,
			"description": "Optional. Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
			"routing": {
				"send": {
					"property": "priority",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Queue",
			"name": "queue",
			"type": "string",
			"default": "",
			"description": "Optional. When you create a job, you can specify a queue to send it to. If you don't specify, the job will go to the default queue. For more about queues, see the User Guide topic at https://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html.",
			"routing": {
				"send": {
					"property": "queue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role",
			"name": "role",
			"type": "string",
			"default": "",
			"description": "Required. The IAM role you use for creating this job. For details about permissions, see the User Guide topic at the User Guide at https://docs.aws.amazon.com/mediaconvert/latest/ug/iam-role.html.",
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"AvailBlanking\": {},\n  \"Esam\": {},\n  \"ExtendedDataServices\": {},\n  \"Inputs\": {},\n  \"KantarWatermark\": {},\n  \"MotionImageInserter\": {},\n  \"NielsenConfiguration\": {},\n  \"NielsenNonLinearWatermark\": {},\n  \"OutputGroups\": {},\n  \"TimecodeConfig\": {},\n  \"TimedMetadataInsertion\": {}\n}",
			"description": "JobSettings contains all the transcode settings for a job.",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Simulate Reserved Queue",
			"name": "simulateReservedQueue",
			"type": "options",
			"default": "DISABLED",
			"description": "Enable this setting when you run a test job to estimate how many reserved transcoding slots (RTS) you need. When this is enabled, MediaConvert runs your job from an on-demand queue with similar performance to what you will see with one RTS in a reserved queue. This setting is disabled by default.",
			"options": [
				{
					"name": "DISABLED",
					"value": "DISABLED"
				},
				{
					"name": "ENABLED",
					"value": "ENABLED"
				}
			],
			"routing": {
				"send": {
					"property": "simulateReservedQueue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Status Update Interval",
			"name": "statusUpdateInterval",
			"type": "options",
			"default": "SECONDS_10",
			"description": "Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.",
			"options": [
				{
					"name": "SECONDS 10",
					"value": "SECONDS_10"
				},
				{
					"name": "SECONDS 12",
					"value": "SECONDS_12"
				},
				{
					"name": "SECONDS 15",
					"value": "SECONDS_15"
				},
				{
					"name": "SECONDS 20",
					"value": "SECONDS_20"
				},
				{
					"name": "SECONDS 30",
					"value": "SECONDS_30"
				},
				{
					"name": "SECONDS 60",
					"value": "SECONDS_60"
				},
				{
					"name": "SECONDS 120",
					"value": "SECONDS_120"
				},
				{
					"name": "SECONDS 180",
					"value": "SECONDS_180"
				},
				{
					"name": "SECONDS 240",
					"value": "SECONDS_240"
				},
				{
					"name": "SECONDS 300",
					"value": "SECONDS_300"
				},
				{
					"name": "SECONDS 360",
					"value": "SECONDS_360"
				},
				{
					"name": "SECONDS 420",
					"value": "SECONDS_420"
				},
				{
					"name": "SECONDS 480",
					"value": "SECONDS_480"
				},
				{
					"name": "SECONDS 540",
					"value": "SECONDS_540"
				},
				{
					"name": "SECONDS 600",
					"value": "SECONDS_600"
				}
			],
			"routing": {
				"send": {
					"property": "statusUpdateInterval",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Optional. The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.  Use standard AWS tags on your job for automatic integration with AWS services and for custom integrations and workflows.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "User Metadata",
			"name": "userMetadata",
			"type": "json",
			"default": "{}",
			"description": "Optional. User-defined metadata that you want to associate with an MediaConvert job. You specify metadata in key/value pairs.  Use only for existing integrations or workflows that rely on job metadata tags. Otherwise, we recommend that you use standard AWS tags.",
			"routing": {
				"send": {
					"property": "userMetadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job"
					]
				}
			}
		},
		{
			"displayName": "GET /2017-08-29/jobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Optional. Number of jobs, up to twenty, that will be returned at one time.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Optional. Use this string, provided with the response to a previous request, to request the next batch of jobs.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.",
			"default": "ASCENDING",
			"type": "options",
			"options": [
				{
					"name": "ASCENDING",
					"value": "ASCENDING"
				},
				{
					"name": "DESCENDING",
					"value": "DESCENDING"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Queue",
			"name": "queue",
			"description": "Optional. Provide a queue name to get back only jobs from that queue.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "queue",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "Optional. A job's status can be SUBMITTED, PROGRESSING, COMPLETE, CANCELED, or ERROR.",
			"default": "SUBMITTED",
			"type": "options",
			"options": [
				{
					"name": "SUBMITTED",
					"value": "SUBMITTED"
				},
				{
					"name": "PROGRESSING",
					"value": "PROGRESSING"
				},
				{
					"name": "COMPLETE",
					"value": "COMPLETE"
				},
				{
					"name": "CANCELED",
					"value": "CANCELED"
				},
				{
					"name": "ERROR",
					"value": "ERROR"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /2017-08-29/jobTemplates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Acceleration Settings",
			"name": "accelerationSettings",
			"type": "json",
			"default": "{}",
			"description": "Accelerated transcoding can significantly speed up jobs with long, visually complex content.",
			"routing": {
				"send": {
					"property": "accelerationSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"type": "string",
			"default": "",
			"description": "Optional. A category for the job template you are creating",
			"routing": {
				"send": {
					"property": "category",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Optional. A description of the job template you are creating.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Hop Destinations",
			"name": "hopDestinations",
			"type": "json",
			"default": "[\n  {\n    \"Queue\": {},\n    \"WaitMinutes\": {}\n  }\n]",
			"description": "Optional. Use queue hopping to avoid overly long waits in the backlog of the queue that you submit your job to. Specify an alternate queue and the maximum time that your job will wait in the initial queue before hopping. For more information about this feature, see the AWS Elemental MediaConvert User Guide.",
			"routing": {
				"send": {
					"property": "hopDestinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the job template you are creating.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Priority",
			"name": "priority",
			"type": "number",
			"default": 0,
			"description": "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
			"routing": {
				"send": {
					"property": "priority",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Queue",
			"name": "queue",
			"type": "string",
			"default": "",
			"description": "Optional. The queue that jobs created from this template are assigned to. If you don't specify this, jobs will go to the default queue.",
			"routing": {
				"send": {
					"property": "queue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"AvailBlanking\": {},\n  \"Esam\": {},\n  \"ExtendedDataServices\": {},\n  \"Inputs\": {},\n  \"KantarWatermark\": {},\n  \"MotionImageInserter\": {},\n  \"NielsenConfiguration\": {},\n  \"NielsenNonLinearWatermark\": {},\n  \"OutputGroups\": {},\n  \"TimecodeConfig\": {},\n  \"TimedMetadataInsertion\": {}\n}",
			"description": "JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Status Update Interval",
			"name": "statusUpdateInterval",
			"type": "options",
			"default": "SECONDS_10",
			"description": "Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.",
			"options": [
				{
					"name": "SECONDS 10",
					"value": "SECONDS_10"
				},
				{
					"name": "SECONDS 12",
					"value": "SECONDS_12"
				},
				{
					"name": "SECONDS 15",
					"value": "SECONDS_15"
				},
				{
					"name": "SECONDS 20",
					"value": "SECONDS_20"
				},
				{
					"name": "SECONDS 30",
					"value": "SECONDS_30"
				},
				{
					"name": "SECONDS 60",
					"value": "SECONDS_60"
				},
				{
					"name": "SECONDS 120",
					"value": "SECONDS_120"
				},
				{
					"name": "SECONDS 180",
					"value": "SECONDS_180"
				},
				{
					"name": "SECONDS 240",
					"value": "SECONDS_240"
				},
				{
					"name": "SECONDS 300",
					"value": "SECONDS_300"
				},
				{
					"name": "SECONDS 360",
					"value": "SECONDS_360"
				},
				{
					"name": "SECONDS 420",
					"value": "SECONDS_420"
				},
				{
					"name": "SECONDS 480",
					"value": "SECONDS_480"
				},
				{
					"name": "SECONDS 540",
					"value": "SECONDS_540"
				},
				{
					"name": "SECONDS 600",
					"value": "SECONDS_600"
				}
			],
			"routing": {
				"send": {
					"property": "statusUpdateInterval",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Job Template"
					]
				}
			}
		},
		{
			"displayName": "GET /2017-08-29/jobTemplates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "Optionally, specify a job template category to limit responses to only job templates from that category.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "List By",
			"name": "listBy",
			"description": "Optional. When you request a list of job templates, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
			"default": "NAME",
			"type": "options",
			"options": [
				{
					"name": "NAME",
					"value": "NAME"
				},
				{
					"name": "CREATION DATE",
					"value": "CREATION_DATE"
				},
				{
					"name": "SYSTEM",
					"value": "SYSTEM"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "listBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Optional. Number of job templates, up to twenty, that will be returned at one time.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Use this string, provided with the response to a previous request, to request the next batch of job templates.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.",
			"default": "ASCENDING",
			"type": "options",
			"options": [
				{
					"name": "ASCENDING",
					"value": "ASCENDING"
				},
				{
					"name": "DESCENDING",
					"value": "DESCENDING"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Job Templates"
					]
				}
			}
		},
		{
			"displayName": "POST /2017-08-29/presets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"type": "string",
			"default": "",
			"description": "Optional. A category for the preset you are creating.",
			"routing": {
				"send": {
					"property": "category",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Optional. A description of the preset you are creating.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the preset you are creating.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"AudioDescriptions\": [\n    {\n      \"AudioChannelTaggingSettings\": {},\n      \"AudioNormalizationSettings\": {},\n      \"AudioSourceName\": {},\n      \"AudioType\": {},\n      \"AudioTypeControl\": {},\n      \"CodecSettings\": {},\n      \"CustomLanguageCode\": {},\n      \"LanguageCode\": {},\n      \"LanguageCodeControl\": {},\n      \"RemixSettings\": {},\n      \"StreamName\": {}\n    }\n  ],\n  \"CaptionDescriptions\": {},\n  \"ContainerSettings\": {},\n  \"VideoDescription\": {}\n}",
			"description": "Settings for preset",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Preset"
					]
				}
			}
		},
		{
			"displayName": "GET /2017-08-29/presets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "Optionally, specify a preset category to limit responses to only presets from that category.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "List By",
			"name": "listBy",
			"description": "Optional. When you request a list of presets, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by name.",
			"default": "NAME",
			"type": "options",
			"options": [
				{
					"name": "NAME",
					"value": "NAME"
				},
				{
					"name": "CREATION DATE",
					"value": "CREATION_DATE"
				},
				{
					"name": "SYSTEM",
					"value": "SYSTEM"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "listBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Optional. Number of presets, up to twenty, that will be returned at one time",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Use this string, provided with the response to a previous request, to request the next batch of presets.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.",
			"default": "ASCENDING",
			"type": "options",
			"options": [
				{
					"name": "ASCENDING",
					"value": "ASCENDING"
				},
				{
					"name": "DESCENDING",
					"value": "DESCENDING"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Presets"
					]
				}
			}
		},
		{
			"displayName": "POST /2017-08-29/queues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Optional. A description of the queue that you are creating.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the queue that you are creating.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Pricing Plan",
			"name": "pricingPlan",
			"type": "options",
			"default": "ON_DEMAND",
			"description": "Specifies whether the pricing plan for the queue is on-demand or reserved. For on-demand, you pay per minute, billed in increments of .01 minute. For reserved, you pay for the transcoding capacity of the entire queue, regardless of how much or how little you use it. Reserved pricing requires a 12-month commitment.",
			"options": [
				{
					"name": "ON DEMAND",
					"value": "ON_DEMAND"
				},
				{
					"name": "RESERVED",
					"value": "RESERVED"
				}
			],
			"routing": {
				"send": {
					"property": "pricingPlan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Reservation Plan Settings",
			"name": "reservationPlanSettings",
			"type": "json",
			"default": "{\n  \"RenewalType\": {},\n  \"ReservedSlots\": {}\n}",
			"description": "Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.",
			"routing": {
				"send": {
					"property": "reservationPlanSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "ACTIVE",
			"description": "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "PAUSED",
					"value": "PAUSED"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "GET /2017-08-29/queues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "List By",
			"name": "listBy",
			"description": "Optional. When you request a list of queues, you can choose to list them alphabetically by NAME or chronologically by CREATION_DATE. If you don't specify, the service will list them by creation date.",
			"default": "NAME",
			"type": "options",
			"options": [
				{
					"name": "NAME",
					"value": "NAME"
				},
				{
					"name": "CREATION DATE",
					"value": "CREATION_DATE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "listBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Optional. Number of queues, up to twenty, that will be returned at one time.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "Use this string, provided with the response to a previous request, to request the next batch of queues.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "Optional. When you request lists of resources, you can specify whether they are sorted in ASCENDING or DESCENDING order. Default varies by resource.",
			"default": "ASCENDING",
			"type": "options",
			"options": [
				{
					"name": "ASCENDING",
					"value": "ASCENDING"
				},
				{
					"name": "DESCENDING",
					"value": "DESCENDING"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2017-08-29/jobTemplates/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job Template"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the job template to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Job Template"
					]
				}
			}
		},
		{
			"displayName": "GET /2017-08-29/jobTemplates/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Template"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the job template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Job Template"
					]
				}
			}
		},
		{
			"displayName": "PUT /2017-08-29/jobTemplates/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Template"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the job template you are modifying",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Template"
					]
				}
			}
		},
		{
			"displayName": "Acceleration Settings",
			"name": "accelerationSettings",
			"type": "json",
			"default": "{}",
			"description": "Accelerated transcoding can significantly speed up jobs with long, visually complex content.",
			"routing": {
				"send": {
					"property": "accelerationSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Template"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"type": "string",
			"default": "",
			"description": "The new category for the job template, if you are changing it.",
			"routing": {
				"send": {
					"property": "category",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Template"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The new description for the job template, if you are changing it.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Template"
					]
				}
			}
		},
		{
			"displayName": "Hop Destinations",
			"name": "hopDestinations",
			"type": "json",
			"default": "[\n  {\n    \"Queue\": {},\n    \"WaitMinutes\": {}\n  }\n]",
			"description": "Optional list of hop destinations.",
			"routing": {
				"send": {
					"property": "hopDestinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Template"
					]
				}
			}
		},
		{
			"displayName": "Priority",
			"name": "priority",
			"type": "number",
			"default": 0,
			"description": "Specify the relative priority for this job. In any given queue, the service begins processing the job with the highest value first. When more than one job has the same priority, the service begins processing the job that you submitted first. If you don't specify a priority, the service uses the default value 0.",
			"routing": {
				"send": {
					"property": "priority",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Template"
					]
				}
			}
		},
		{
			"displayName": "Queue",
			"name": "queue",
			"type": "string",
			"default": "",
			"description": "The new queue for the job template, if you are changing it.",
			"routing": {
				"send": {
					"property": "queue",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Template"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"AvailBlanking\": {},\n  \"Esam\": {},\n  \"ExtendedDataServices\": {},\n  \"Inputs\": {},\n  \"KantarWatermark\": {},\n  \"MotionImageInserter\": {},\n  \"NielsenConfiguration\": {},\n  \"NielsenNonLinearWatermark\": {},\n  \"OutputGroups\": {},\n  \"TimecodeConfig\": {},\n  \"TimedMetadataInsertion\": {}\n}",
			"description": "JobTemplateSettings contains all the transcode settings saved in the template that will be applied to jobs created from it.",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Template"
					]
				}
			}
		},
		{
			"displayName": "Status Update Interval",
			"name": "statusUpdateInterval",
			"type": "options",
			"default": "SECONDS_10",
			"description": "Specify how often MediaConvert sends STATUS_UPDATE events to Amazon CloudWatch Events. Set the interval, in seconds, between status updates. MediaConvert sends an update at this interval from the time the service begins processing your job to the time it completes the transcode or encounters an error.",
			"options": [
				{
					"name": "SECONDS 10",
					"value": "SECONDS_10"
				},
				{
					"name": "SECONDS 12",
					"value": "SECONDS_12"
				},
				{
					"name": "SECONDS 15",
					"value": "SECONDS_15"
				},
				{
					"name": "SECONDS 20",
					"value": "SECONDS_20"
				},
				{
					"name": "SECONDS 30",
					"value": "SECONDS_30"
				},
				{
					"name": "SECONDS 60",
					"value": "SECONDS_60"
				},
				{
					"name": "SECONDS 120",
					"value": "SECONDS_120"
				},
				{
					"name": "SECONDS 180",
					"value": "SECONDS_180"
				},
				{
					"name": "SECONDS 240",
					"value": "SECONDS_240"
				},
				{
					"name": "SECONDS 300",
					"value": "SECONDS_300"
				},
				{
					"name": "SECONDS 360",
					"value": "SECONDS_360"
				},
				{
					"name": "SECONDS 420",
					"value": "SECONDS_420"
				},
				{
					"name": "SECONDS 480",
					"value": "SECONDS_480"
				},
				{
					"name": "SECONDS 540",
					"value": "SECONDS_540"
				},
				{
					"name": "SECONDS 600",
					"value": "SECONDS_600"
				}
			],
			"routing": {
				"send": {
					"property": "statusUpdateInterval",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Job Template"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2017-08-29/policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /2017-08-29/policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Policy"
					]
				}
			}
		},
		{
			"displayName": "PUT /2017-08-29/policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Policy",
			"name": "policy",
			"type": "json",
			"default": "{\n  \"HttpsInputs\": {},\n  \"S3Inputs\": {}\n}",
			"description": "A policy configures behavior that you allow or disallow for your account. For information about MediaConvert policies, see the user guide at http://docs.aws.amazon.com/mediaconvert/latest/ug/what-is.html",
			"routing": {
				"send": {
					"property": "policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Policy"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2017-08-29/presets/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Preset"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the preset to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Preset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Preset"
					]
				}
			}
		},
		{
			"displayName": "GET /2017-08-29/presets/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Preset"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the preset.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Preset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Preset"
					]
				}
			}
		},
		{
			"displayName": "PUT /2017-08-29/presets/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Preset"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the preset you are modifying.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Preset"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"type": "string",
			"default": "",
			"description": "The new category for the preset, if you are changing it.",
			"routing": {
				"send": {
					"property": "category",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Preset"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The new description for the preset, if you are changing it.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Preset"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"AudioDescriptions\": [\n    {\n      \"AudioChannelTaggingSettings\": {},\n      \"AudioNormalizationSettings\": {},\n      \"AudioSourceName\": {},\n      \"AudioType\": {},\n      \"AudioTypeControl\": {},\n      \"CodecSettings\": {},\n      \"CustomLanguageCode\": {},\n      \"LanguageCode\": {},\n      \"LanguageCodeControl\": {},\n      \"RemixSettings\": {},\n      \"StreamName\": {}\n    }\n  ],\n  \"CaptionDescriptions\": {},\n  \"ContainerSettings\": {},\n  \"VideoDescription\": {}\n}",
			"description": "Settings for preset",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Preset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Preset"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2017-08-29/queues/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Queue"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the queue that you want to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Queue"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Queue"
					]
				}
			}
		},
		{
			"displayName": "GET /2017-08-29/queues/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Queue"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the queue that you want information about.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Queue"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Queue"
					]
				}
			}
		},
		{
			"displayName": "PUT /2017-08-29/queues/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the queue that you are modifying.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The new description for the queue, if you are changing it.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue"
					]
				}
			}
		},
		{
			"displayName": "Reservation Plan Settings",
			"name": "reservationPlanSettings",
			"type": "json",
			"default": "{\n  \"RenewalType\": {},\n  \"ReservedSlots\": {}\n}",
			"description": "Details about the pricing plan for your reserved queue. Required for reserved queues and not applicable to on-demand queues.",
			"routing": {
				"send": {
					"property": "reservationPlanSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "ACTIVE",
			"description": "Queues can be ACTIVE or PAUSED. If you pause a queue, jobs in that queue won't begin. Jobs that are running when you pause a queue continue to run until they finish or result in an error.",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "PAUSED",
					"value": "PAUSED"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue"
					]
				}
			}
		},
		{
			"displayName": "POST /2017-08-29/endpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "Optional. Max number of endpoints, up to twenty, that will be returned at one time.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Mode",
			"name": "mode",
			"type": "options",
			"default": "DEFAULT",
			"description": "Optional field, defaults to DEFAULT. Specify DEFAULT for this operation to return your endpoints if any exist, or to create an endpoint for you and return it if one doesn't already exist. Specify GET_ONLY to return your endpoints if any exist, or an empty list if none exist.",
			"options": [
				{
					"name": "DEFAULT",
					"value": "DEFAULT"
				},
				{
					"name": "GET ONLY",
					"value": "GET_ONLY"
				}
			],
			"routing": {
				"send": {
					"property": "mode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "Use this string, provided with the response to a previous request, to request the next batch of endpoints.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Endpoints"
					]
				}
			}
		},
		{
			"displayName": "DELETE /2017-08-29/certificates/{arn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Certificate"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "arn",
			"required": true,
			"description": "The ARN of the ACM certificate that you want to disassociate from your MediaConvert resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Certificate"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Certificate"
					]
				}
			}
		},
		{
			"displayName": "GET /2017-08-29/tags/{arn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "arn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the resource that you want to list tags for. To get the ARN, send a GET request with the resource name.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "PUT /2017-08-29/tags/{arn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Arn",
			"name": "arn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the resource that you want to remove tags from. To get the ARN, send a GET request with the resource name.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The keys of the tags that you want to remove from the resource.",
			"routing": {
				"send": {
					"property": "tagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /2017-08-29/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arn",
			"name": "arn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource that you want to tag. To get the ARN, send a GET request with the resource name.",
			"routing": {
				"send": {
					"property": "arn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The tags that you want to add to the resource. You can tag resources with a key-value pair or with only a key.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
];
